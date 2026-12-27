import type { MetadataRoute } from 'next';
import { SITE } from '../lib/config/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE.url },
    ...SITE.nav
      .filter(({ href }) => href !== SITE.journal.href)
      .map(({ href }) => ({
        url: new URL(href, SITE.url).href,
      })),
  ];
}
