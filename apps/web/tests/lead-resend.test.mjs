import assert from 'node:assert/strict';
import { test } from 'node:test';
import { resendPendingLeads, saveLeadBackup } from '../src/lib/lead-backup.ts';
import { sendLeadEmail } from '../src/lib/lead-mail.ts';

const lead = { name: '홍길동', phone: '01012345678', interestDevice: 'Galaxy S26', contactTime: '오후 7시' };
const receivedAt = new Date('2026-12-27T00:00:00.000Z');
const soon = new Date('2026-12-27T01:00:00.000Z');

function memoryKv() {
  const store = new Map();
  return {
    store,
    async put(key, value, options) {
      store.set(key, { value, options });
    },
    async get(key) {
      return store.get(key)?.value ?? null;
    },
    async delete(key) {
      store.delete(key);
    },
    async list({ prefix }) {
      return { keys: [...store.keys()].filter((name) => name.startsWith(prefix)).map((name) => ({ name })) };
    },
  };
}

test('an emailed lead is not queued for resending', async () => {
  const kv = memoryKv();
  await saveLeadBackup(kv, lead, receivedAt, 'sent', 'a');
  assert.deepEqual([...kv.store.keys()], ['lead:2026-12-27T00:00:00.000Z:a']);
});

test('an unsent lead is resent once, marked sent, and keeps its original expiry', async () => {
  const kv = memoryKv();
  const key = await saveLeadBackup(kv, lead, receivedAt, 'failed', 'a');
  const sent = [];
  const send = async (item, at) => {
    sent.push([item.name, at.toISOString()]);
    return 'sent';
  };

  assert.deepEqual(await resendPendingLeads(kv, send, soon), { sent: 1, remaining: 0 });
  assert.deepEqual(sent, [['홍길동', receivedAt.toISOString()]]);
  assert.deepEqual([...kv.store.keys()], [key]);
  const saved = kv.store.get(key);
  assert.equal(JSON.parse(saved.value).emailStatus, 'sent');
  assert.equal(saved.options.expiration, receivedAt.getTime() / 1000 + 30 * 24 * 60 * 60);

  assert.deepEqual(await resendPendingLeads(kv, send, soon), { sent: 0, remaining: 0 });
  assert.equal(sent.length, 1);
});

test('a lead stays queued while email keeps failing', async () => {
  const kv = memoryKv();
  await saveLeadBackup(kv, lead, receivedAt, 'failed', 'a');
  assert.deepEqual(await resendPendingLeads(kv, async () => 'failed', soon), { sent: 0, remaining: 1 });
  assert.equal(kv.store.size, 2);
});

test('a queue entry whose backup already expired is dropped', async () => {
  const kv = memoryKv();
  const key = await saveLeadBackup(kv, lead, receivedAt, 'failed', 'a');
  await kv.delete(key);
  const send = async () => assert.fail('must not send');
  assert.deepEqual(await resendPendingLeads(kv, send, soon), { sent: 0, remaining: 0 });
  assert.equal(kv.store.size, 0);
});

test('email reports missing settings, rejection, network errors and success', async () => {
  const settings = { apiKey: 'k', to: 'a@example.com, b@example.com', siteName: '스피드 통신' };
  const reply = (ok) => async () => ({ ok, status: ok ? 200 : 500, text: async () => '' });
  const originalError = console.error;
  console.error = () => {};
  try {
    assert.equal(await sendLeadEmail(lead, receivedAt, { siteName: 'x' }, reply(true)), 'not_configured');
    assert.equal(await sendLeadEmail(lead, receivedAt, settings, reply(false)), 'failed');
    const offline = async () => {
      throw new Error('offline');
    };
    assert.equal(await sendLeadEmail(lead, receivedAt, settings, offline), 'failed');
    let body;
    const capture = async (_url, init) => {
      body = JSON.parse(init.body);
      return { ok: true, status: 200, text: async () => '' };
    };
    assert.equal(await sendLeadEmail(lead, receivedAt, settings, capture), 'sent');
    assert.deepEqual(body.to, ['a@example.com', 'b@example.com']);
  } finally {
    console.error = originalError;
  }
});
