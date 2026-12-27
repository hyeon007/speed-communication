// Pages are prerendered before the public address is known, so they are built with a
// placeholder that custom-worker.ts swaps for the address the visitor used. This keeps
// canonical, share and sitemap URLs correct without configuration, even after a domain change.

export const ORIGIN_PLACEHOLDER = 'https://site-origin.invalid';

const TEXT_TYPES = /^(text\/(html|plain|xml|x-component)|application\/xml)\b/;

export async function fillSiteOrigin(request: Request, response: Response): Promise<Response> {
  if (!response.body || !TEXT_TYPES.test(response.headers.get('content-type') ?? '')) {
    return response;
  }
  const text = await response.text();
  const headers = new Headers(response.headers);
  headers.delete('content-length');
  return new Response(text.replaceAll(ORIGIN_PLACEHOLDER, `https://${new URL(request.url).host}`), {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}
