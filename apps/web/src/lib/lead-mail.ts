// Sends the consultation notification email through Resend. Shared by the API route and the
// scheduled resend job.

import { buildLeadEmail, type Lead } from './lead.ts';
import type { EmailStatus } from './lead-backup.ts';

const RESEND_ENDPOINT = 'https://api.resend.com/emails';
// Resend's shared sender works without a verified domain, but only delivers to the account owner's address.
const DEFAULT_FROM = 'onboarding@resend.dev';

export type LeadMailSettings = {
  apiKey?: string;
  to?: string;
  from?: string;
  siteName: string;
};

type FetchLike = (
  input: string,
  init: { method: string; headers: Record<string, string>; body: string },
) => Promise<{ ok: boolean; status: number; text(): Promise<string> }>;

export async function sendLeadEmail(
  lead: Lead,
  receivedAt: Date,
  { apiKey, to, from, siteName }: LeadMailSettings,
  fetchImpl: FetchLike = fetch,
): Promise<EmailStatus> {
  if (!apiKey || !to) {
    console.error('Lead email is not configured: RESEND_API_KEY and LEAD_NOTIFY_EMAIL_TO are required.');
    return 'not_configured';
  }

  const email = buildLeadEmail(lead, siteName, receivedAt);
  try {
    const response = await fetchImpl(RESEND_ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: `${siteName} <${from || DEFAULT_FROM}>`,
        to: to.split(',').map((address) => address.trim()),
        subject: email.subject,
        text: email.text,
        html: email.html,
      }),
    });
    if (!response.ok) {
      console.error('Resend rejected the lead email.', response.status, await response.text());
      return 'failed';
    }
    return 'sent';
  } catch (error) {
    console.error('Resend request failed.', error);
    return 'failed';
  }
}
