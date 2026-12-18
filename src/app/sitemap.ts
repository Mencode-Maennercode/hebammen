import type { MetadataRoute } from 'next';
import { LANGUAGES } from '@/i18n/sprachen';
import { sprachfassungen, url } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';
import { SLUGS } from '@/lib/themen';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...[undefined, ...SLUGS].flatMap((slug) =>
      LANGUAGES.map((l) => ({ url: url(l.code, slug), alternates: { languages: sprachfassungen(slug) } }))
    ),
    { url: `${SITE_URL}/impressum/` },
    { url: `${SITE_URL}/datenschutz/` },
  ];
}
