import { expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import sitemap from '../src/app/sitemap';
import { SITE } from '../src/lib/config/site';

const workerConfig = Bun.JSONC.parse(
  readFileSync(new URL('../wrangler.jsonc', import.meta.url), 'utf8'),
) as {
  routes: { custom_domain: boolean; pattern: string }[];
  assets: { run_worker_first: string[] };
  services: { binding: string; service: string }[];
};

test('the main Worker owns only its existing custom domains', () => {
  expect(
    workerConfig.routes.map(({ custom_domain, pattern }) => ({
      custom_domain,
      pattern,
    })),
  ).toEqual([
    { custom_domain: true, pattern: 'scsys.io' },
    { custom_domain: true, pattern: 'www.scsys.io' },
  ]);
});

test('the site points Journal navigation at the separate application mount', () => {
  expect(SITE.journal.href).toBe('/blog');
  expect(SITE.nav.filter(({ label }) => label === 'Journal')).toEqual([
    SITE.journal,
  ]);
});

test('the main sitemap covers editorial pages and leaves the Journal independent', () => {
  expect(
    sitemap()
      .map(({ url }) => url)
      .sort(),
  ).toEqual([
    SITE.url,
    SITE.url + '/about',
    SITE.url + '/ecosystem',
    SITE.url + '/products',
    SITE.url + '/research',
  ]);
});

test('API, admin and Journal URLs reach the Worker before static assets', () => {
  expect(workerConfig.assets.run_worker_first).toEqual([
    '/admin',
    '/admin/*',
    '/api',
    '/api/*',
    '/blog',
    '/blog/*',
  ]);
});

test('the Journal binding targets the independent service alongside OpenNext', () => {
  expect(workerConfig.services).toContainEqual({
    binding: 'JOURNAL',
    service: 'scsys-io-blog',
  });
  expect(workerConfig.services).toContainEqual({
    binding: 'WORKER_SELF_REFERENCE',
    service: 'scsys-io-www',
  });
});
