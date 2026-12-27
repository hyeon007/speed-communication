// Worker entry point: the OpenNext site with its public address filled in, plus a scheduled job that re-sends consultation
// emails which failed the first time.

// The file only exists after `opennextjs-cloudflare build`, so ts-expect-error would fail once built.
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import { default as site } from './.open-next/worker.js';
import { resendPendingLeads, type LeadQueueKv } from './src/lib/lead-backup.ts';
import { sendLeadEmail } from './src/lib/lead-mail.ts';
import { siteConfig } from './src/lib/site-config.ts';
import { fillSiteOrigin } from './src/lib/site-origin.ts';

type Env = {
  LEADS: LeadQueueKv;
  RESEND_API_KEY?: string;
  LEAD_NOTIFY_EMAIL_TO?: string;
  LEAD_NOTIFY_EMAIL_FROM?: string;
};

const worker = {
  async fetch(request: Request, env: Env, ctx: unknown): Promise<Response> {
    return fillSiteOrigin(request, await site.fetch(request, env, ctx));
  },

  async scheduled(_controller: unknown, env: Env) {
    const result = await resendPendingLeads(env.LEADS, (lead, receivedAt) =>
      sendLeadEmail(lead, receivedAt, {
        apiKey: env.RESEND_API_KEY,
        to: env.LEAD_NOTIFY_EMAIL_TO,
        from: env.LEAD_NOTIFY_EMAIL_FROM,
        siteName: siteConfig.name,
      }),
    );
    if (result.sent > 0 || result.remaining > 0) {
      console.log('Resent pending leads.', result);
    }
  },
};

export default worker;
