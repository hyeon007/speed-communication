import { getCloudflareContext } from '@opennextjs/cloudflare';
import { validateLead } from '@/lib/lead';
import { saveLeadBackup, type LeadKv } from '@/lib/lead-backup';
import { sendLeadEmail } from '@/lib/lead-mail';
import { siteConfig } from '@/lib/site-config';
import { verifyTurnstileToken } from '@/lib/turnstile';

const RECEIVED = { status: 'received', message: '상담 신청이 접수되었습니다.' };

function fallbackMessage(reason: string) {
  return siteConfig.contactPhone
    ? `${reason} ${siteConfig.contactPhone}로 전화 주시면 바로 안내드립니다.`
    : `${reason} 잠시 후 다시 시도해주세요.`;
}

function getLeadKv(): LeadKv | null {
  try {
    const { env } = getCloudflareContext();
    return (env as unknown as { LEADS?: LeadKv }).LEADS ?? null;
  } catch {
    // Not running on Cloudflare (e.g. plain `next dev` without bindings).
    return null;
  }
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ message: '요청 형식이 올바르지 않습니다.' }, { status: 400 });
  }

  const result = validateLead(body);
  if (!result.ok) {
    if ('spam' in result) {
      // Look successful to bots so they don't adapt.
      return Response.json(RECEIVED, { status: 201 });
    }
    return Response.json({ message: result.message }, { status: 400 });
  }

  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
  if (turnstileSecret) {
    const token = (body as { turnstileToken?: unknown }).turnstileToken;
    const passed = await verifyTurnstileToken(token, turnstileSecret, request.headers.get('cf-connecting-ip'));
    if (!passed) {
      return Response.json({ message: '자동 입력 방지 확인에 실패했습니다. 확인을 다시 진행해주세요.' }, { status: 403 });
    }
  } else {
    console.warn('TURNSTILE_SECRET_KEY is not set; accepting lead without bot verification.');
  }

  const receivedAt = new Date();
  const emailStatus = await sendLeadEmail(result.lead, receivedAt, {
    apiKey: process.env.RESEND_API_KEY,
    to: process.env.LEAD_NOTIFY_EMAIL_TO,
    from: process.env.LEAD_NOTIFY_EMAIL_FROM,
    siteName: siteConfig.name,
  });

  // Back up every lead, including emailed ones, in case the email lands in spam.
  let isBackedUp = false;
  const kv = getLeadKv();
  if (kv) {
    try {
      await saveLeadBackup(kv, result.lead, receivedAt, emailStatus);
      isBackedUp = true;
    } catch (error) {
      console.error('Failed to back up lead to KV.', error);
    }
  } else {
    console.warn('LEADS KV binding is missing; lead was not backed up.');
  }

  // A backed-up lead whose email failed is retried by the scheduled job, so the customer is done.
  if (emailStatus === 'sent' || isBackedUp) {
    return Response.json(RECEIVED, { status: 201 });
  }
  return Response.json(
    { message: fallbackMessage(emailStatus === 'not_configured' ? '상담 접수 시스템을 점검 중입니다.' : '상담 신청 전송에 실패했습니다.') },
    { status: emailStatus === 'not_configured' ? 503 : 502 },
  );
}
