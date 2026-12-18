import { SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';

// Alle Crawler duerfen alles lesen, auch KI-Suchen. Das Content-Signal ist
// dasselbe wie auf der bisherigen Website.
export const GET = () =>
  new Response(`User-agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=yes
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`);
