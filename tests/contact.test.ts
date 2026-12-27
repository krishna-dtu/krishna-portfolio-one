import { test } from 'node:test';
import assert from 'node:assert/strict';
import { draft, messageSchema } from '@/lib/contact';
import { deliver } from '@/lib/delivery';
import { profile } from '@/data/profile';
import handler from '@/pages/api/contact';
import type { NextApiRequest, NextApiResponse } from 'next';

const message = {
  name: 'Test Sender',
  email: 'person@example.com',
  message: 'A & B?\nA second line. हिन्दी',
  website: '',
} as const;
const settings = { key: 'test-only', from: 'sender@example.com' };
test('Mail drafts encode the recipient, characters and line breaks without opening a service', () => {
  const uri = new URL(draft(message));
  assert.equal(uri.protocol, 'mailto:');
  assert.equal(uri.pathname, profile.email);
  assert.equal(uri.searchParams.size, 2);
  assert.ok(uri.searchParams.get('body')?.startsWith(message.message));
});
test('Reject missing fields, extra fields, line breaks, bot entries and invalid reply addresses', async () => {
  for (const bad of [
    { name: '' },
    { name: 'A\nB' },
    { email: 'invalid' },
    { website: 'spam' },
    { message: '    ' },
    { message: 'x'.repeat(2001) },
    { to: 'other@example.com' },
  ]) {
    assert.equal(messageSchema.safeParse({ ...message, ...bad }).success, false);
    assert.equal(await deliver({ ...message, ...bad }, settings), 400);
  }
});
test('No service credentials or unusable sender leave mail disabled', async () => {
  assert.equal(await deliver(message, {}), 503);
  assert.equal(await deliver(message, { ...settings, from: 'no-domain' }), 503);
});
test('Only a provider acceptance ID with success status counts', async () => {
  const stub: typeof fetch = async (url, init) => {
    const body = JSON.parse(String(init?.body));
    assert.equal(url, 'https://api.resend.com/emails');
    assert.deepEqual(body.to, [profile.email]);
    assert.equal(body.reply_to, message.email);
    assert.equal(body.html, undefined);
    assert.ok(body.text.includes(message.message));
    return Response.json({ id: 'simulated-provider-acceptance' });
  };
  assert.equal(await deliver(message, settings, stub), 200);
});
test('A failed provider, missing receipt, error, timeout or malformed response never reports success', async () => {
  const errors: (typeof fetch)[] = [
    async () => Response.json({ id: 'not-success' }, { status: 429 }),
    async () => Response.json({}),
    async () => Response.json({ id: '   ' }),
    async () => Response.json({ id: 'conflict', error: 'failed' }),
    async () => new Response('not JSON'),
    async () => {
      throw new Error('timeout');
    },
  ];
  for (const request of errors) assert.equal(await deliver(message, settings, request), 502);
});
test('The API rejects unexpected origins, content types, and methods', async () => {
  const check = async (method: string, headers: Record<string, string>) => {
    let status = 0;
    const res = {
      status(code: number) {
        status = code;
        return this;
      },
      setHeader() {},
      json() {},
      end() {},
    };
    await handler({ method, headers, body: {} } as NextApiRequest, res as unknown as NextApiResponse);
    return status;
  };
  assert.equal(await check('GET', {}), 405);
  assert.equal(await check('POST', { 'content-type': 'text/plain' }), 415);
  assert.equal(
    await check('POST', { 'content-type': 'application/json', 'sec-fetch-site': 'cross-site' }),
    403,
  );
});
