// Keeps a short-lived copy of every consultation lead in Cloudflare KV so a request is
// not lost when the notification email fails or lands in spam. Leads whose email did not go
// out are also queued, and a scheduled job (custom-worker.ts) retries them.
// Uses type-only imports so it can be unit-tested with plain `node --test`.

import type { Lead } from './lead.ts';

export const LEAD_BACKUP_TTL_DAYS = 30;
const TTL_SECONDS = LEAD_BACKUP_TTL_DAYS * 24 * 60 * 60;
const PENDING_PREFIX = 'pending:';
// KV rejects expirations less than a minute away.
const MIN_EXPIRY_SECONDS = 60;

export type EmailStatus = 'sent' | 'failed' | 'not_configured';

export type LeadKv = {
  put(key: string, value: string, options: { expirationTtl: number } | { expiration: number }): Promise<void>;
};

export type LeadQueueKv = LeadKv & {
  get(key: string): Promise<string | null>;
  delete(key: string): Promise<void>;
  list(options: { prefix: string }): Promise<{ keys: Array<{ name: string }> }>;
};

type StoredLead = Lead & { receivedAt: string; emailStatus: EmailStatus };

export function leadBackupKey(receivedAt: Date, id: string): string {
  // ISO timestamps sort chronologically, so the KV dashboard lists leads in order.
  return `lead:${receivedAt.toISOString()}:${id}`;
}

export async function saveLeadBackup(
  kv: LeadKv,
  lead: Lead,
  receivedAt: Date,
  emailStatus: EmailStatus,
  id: string = crypto.randomUUID(),
): Promise<string> {
  const key = leadBackupKey(receivedAt, id);
  const stored: StoredLead = { ...lead, receivedAt: receivedAt.toISOString(), emailStatus };
  await kv.put(key, JSON.stringify(stored), { expirationTtl: TTL_SECONDS });
  if (emailStatus !== 'sent') {
    await kv.put(`${PENDING_PREFIX}${key}`, key, { expirationTtl: TTL_SECONDS });
  }
  return key;
}

export async function resendPendingLeads(
  kv: LeadQueueKv,
  send: (lead: Lead, receivedAt: Date) => Promise<EmailStatus>,
  now: Date = new Date(),
): Promise<{ sent: number; remaining: number }> {
  const { keys } = await kv.list({ prefix: PENDING_PREFIX });
  let sent = 0;
  let remaining = 0;

  for (const { name: pendingKey } of keys) {
    const key = pendingKey.slice(PENDING_PREFIX.length);
    const value = await kv.get(key);
    if (value === null) {
      await kv.delete(pendingKey);
      continue;
    }

    const stored = JSON.parse(value) as StoredLead;
    const receivedAt = new Date(stored.receivedAt);
    if ((await send(stored, receivedAt)) !== 'sent') {
      remaining += 1;
      continue;
    }

    // Leave the queue first: if the status update below fails, the email is not sent twice.
    await kv.delete(pendingKey);
    sent += 1;
    const expiration = Math.floor(receivedAt.getTime() / 1000) + TTL_SECONDS;
    if (expiration - now.getTime() / 1000 > MIN_EXPIRY_SECONDS) {
      await kv.put(key, JSON.stringify({ ...stored, emailStatus: 'sent' }), { expiration });
    }
  }

  return { sent, remaining };
}
