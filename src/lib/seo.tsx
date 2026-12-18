import type { Metadata } from 'next';
import content from '@/data/content.json';
import { FREMDSPRACHEN, LANGUAGES } from '@/i18n/sprachen';
import { uebersetzer } from '@/i18n/server';
import type { LangCode } from '@/i18n/translations';
import { SITE_URL, VORSCHAU, kontakt, links } from './site';
import { START, route, thema, type ThemaSlug } from './themen';

export const url = (lang: LangCode, slug?: ThemaSlug) => `${SITE_URL}${route(lang, slug)}`;

/** hreflang: jede Fassung verweist auf alle anderen und auf sich selbst. */
export const sprachfassungen = (slug?: ThemaSlug): Record<string, string> => ({
  ...Object.fromEntries(LANGUAGES.map((l) => [l.code, url(l.code, slug)])),
  'x-default': url('de', slug),
});

export function metadaten(lang: LangCode, slug?: ThemaSlug): Metadata {
  const { t } = uebersetzer(lang);
  const q = slug ? thema(slug) : START;
  const title = t(q.seoTitel);
  const description = t(q.seoText);
  return {
    title,
    description,
    alternates: { canonical: url(lang, slug), languages: sprachfassungen(slug) },
    openGraph: {
      title,
      description,
      url: url(lang, slug),
      siteName: kontakt.name,
      type: 'website',
      locale: LANGUAGES.find((l) => l.code === lang)!.og,
      images: [{ url: `${SITE_URL}${VORSCHAU}`, width: 1200, height: 630, alt: t('Hebammen am Marienhospital Bonn') }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [`${SITE_URL}${VORSCHAU}`] },
  };
}

export const sprachParams = () => FREMDSPRACHEN.map((lang) => ({ lang }));

// ── Strukturierte Daten (schema.org) ────────────────────────────────────────
// Bewusst ohne Bewertungssterne: Google erlaubt sie nicht fuer das eigene
// Unternehmen. Die Kreisssaal-Durchwahl gehoert hier ebenfalls nicht hinein.

const ID = `${SITE_URL}/#hebammen`;
const KREISSSAAL = /505\s*2205/;

/** FAQ ohne Eintraege, die die Kreisssaal-Durchwahl nennen. */
export const oeffentlicheFaq = content.faq.filter((f) => !KREISSSAAL.test(f.antwort));

const organisation = (lang: LangCode) => {
  const { t } = uebersetzer(lang);
  return {
    '@type': 'Midwifery',
    '@id': ID,
    name: kontakt.name,
    alternateName: [kontakt.nameLang, 'Hebammen am St. Marien-Hospital Bonn'],
    legalName: kontakt.rechtsform,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/bilder/logo.png`,
    image: `${SITE_URL}${VORSCHAU}`,
    description: t(START.seoText),
    email: kontakt.email,
    telephone: kontakt.termine.tel,
    address: {
      '@type': 'PostalAddress',
      streetAddress: kontakt.strasse,
      postalCode: kontakt.plz,
      addressLocality: kontakt.ort,
      addressRegion: 'Nordrhein-Westfalen',
      addressCountry: 'DE',
    },
    geo: { '@type': 'GeoCoordinates', latitude: 50.71749, longitude: 7.09378 },
    areaServed: ['Bonn', 'Rhein-Sieg-Kreis'],
    sameAs: [links.instagram],
    contactPoint: [
      { '@type': 'ContactPoint', contactType: t('Termine Sprechstunde / Geburtsplanung'), telephone: kontakt.termine.tel },
      { '@type': 'ContactPoint', contactType: t('Zentrale (Pforte)'), telephone: kontakt.pforte.tel },
    ],
    containedInPlace: {
      '@type': 'Hospital',
      name: 'St. Marien-Hospital Bonn (GFO Kliniken Bonn)',
      url: 'https://kliniken-bonn.gfo-online.de/',
    },
  };
};

export function schema(lang: LangCode, slug?: ThemaSlug) {
  const { t, tc } = uebersetzer(lang);
  const q = slug ? thema(slug) : START;
  const seite = {
    '@type': slug === 'faq' ? 'FAQPage' : slug === 'kontakt' ? 'ContactPage' : slug === 'ueber-uns' ? 'AboutPage' : 'WebPage',
    '@id': url(lang, slug),
    url: url(lang, slug),
    name: t(q.seoTitel),
    description: t(q.seoText),
    inLanguage: lang,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': ID },
    ...(slug === 'faq' && {
      mainEntity: oeffentlicheFaq.map((f) => ({
        '@type': 'Question',
        name: tc(f.frage),
        acceptedAnswer: { '@type': 'Answer', text: tc(f.antwort) },
      })),
    }),
  };
  const graph: object[] = [
    slug === 'ueber-uns'
      ? {
          ...organisation(lang),
          employee: content.team.map((m) => ({ '@type': 'Person', name: m.name.trim(), jobTitle: 'Hebamme' })),
        }
      : organisation(lang),
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: kontakt.name,
      publisher: { '@id': ID },
      inLanguage: LANGUAGES.map((l) => l.code),
    },
    seite,
  ];
  if (slug) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t('Start'), item: url(lang) },
        { '@type': 'ListItem', position: 2, name: t(thema(slug).titel), item: url(lang, slug) },
      ],
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

export function JsonLd({ lang, slug }: { lang: LangCode; slug?: ThemaSlug }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema(lang, slug)).replace(/</g, '\\u003c') }}
    />
  );
}
