import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fillSiteOrigin, ORIGIN_PLACEHOLDER } from '../src/lib/site-origin.ts';

const request = new Request('http://shop.example/devices');

test('fills in the visited address in pages, sitemap and robots', async () => {
  for (const type of ['text/html; charset=utf-8', 'application/xml', 'text/plain', 'text/x-component']) {
    const page = new Response(`${ORIGIN_PLACEHOLDER}/a ${ORIGIN_PLACEHOLDER}/b`, {
      status: 404,
      headers: { 'content-type': type, 'content-length': '99', 'x-kept': '1' },
    });
    const filled = await fillSiteOrigin(request, page);
    assert.equal(await filled.text(), 'https://shop.example/a https://shop.example/b');
    assert.equal(filled.status, 404);
    assert.equal(filled.headers.get('x-kept'), '1');
    assert.equal(filled.headers.get('content-length'), null);
  }
});

test('leaves other and empty responses untouched', async () => {
  const image = new Response('x', { headers: { 'content-type': 'image/png' } });
  assert.equal(await fillSiteOrigin(request, image), image);
  const notModified = new Response(null, { status: 304, headers: { 'content-type': 'text/html' } });
  assert.equal(await fillSiteOrigin(request, notModified), notModified);
});
