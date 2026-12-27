import { expect, mock, test } from 'bun:test';

// The generated OpenNext module is absent in a clean checkout.
const website = mock(async () => new Response('website'));
mock.module('../.open-next/worker.js', () => ({ default: { fetch: website } }));
const { default: worker } = await import('../worker');
const journal = mock(async (request: Request) => new Response(request.url));
type Args = Parameters<typeof worker.fetch>;
const env = { JOURNAL: { fetch: journal } } as unknown as Args[1];
const ctx = {} as Args[2];

test('Journal requests retain the original path, query, headers and method', async () => {
  for (const path of [
    '/blog',
    '/blog?tag=a%2Fb&tag=b',
    '/blog/',
    '/blog/scip',
    '/blog/rss.xml',
    '/blog/_next/static/app.js?v=2',
    '/blog/sitemap.xml',
  ]) {
    const request = new Request('https://scsys.io' + path, {
      method: 'HEAD',
      headers: { 'If-None-Match': '"asset"' },
    });
    const response = await worker.fetch(request, env, ctx);
    expect(await response.text()).toBe(request.url);
    expect(journal.mock.calls.at(-1)?.[0]).toBe(request);
  }
});

test('sibling paths, other hosts and corporate endpoints stay with OpenNext', async () => {
  for (const url of [
    'https://scsys.io/',
    'https://scsys.io/blogger',
    'https://scsys.io/blog-old',
    'https://scsys.io/blog%2Fpost',
    'https://scsys.io/Blog',
    'https://scsys.io/?next=/blog',
    'https://scsys.io/_next/static/app.js',
    'https://scsys.io/sitemap.xml',
    'https://scsys.io/robots.txt',
    'https://scsys.io/api/session',
    'https://scsys.io/admin',
    'https://www.scsys.io/blog',
    'https://www.scsys.io/blog/scip',
    'https://preview.example.org/blog',
    'https://scsys.io.example.org/blog/rss.xml',
  ]) {
    const request = new Request(url);
    const response = await worker.fetch(request, env, ctx);
    expect(await response.text()).toBe('website');
    expect(website).toHaveBeenLastCalledWith(request, env, ctx);
  }
});
