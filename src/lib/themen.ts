import { BASE_PATH } from './site';
import type { LangCode } from '@/i18n/translations';

/**
 * Themen mit eigener Adresse. Die Unterseiten sind der Einstieg fuer Google und
 * KI-Suchen; auf der Startseite oeffnet dasselbe Thema als Pop-up.
 * Beide zeigen dieselbe Komponente aus src/components/inhalte (siehe INHALTE) –
 * Texte deshalb NUR dort aendern, dann stimmen Pop-up und Unterseite ueberein.
 *
 * Alle Texte hier sind Schluessel fuer src/i18n/translations/*.
 */
export const THEMEN = {
  'vor-der-geburt': {
    titel: 'Vor der Geburt',
    seoTitel: 'Geburtsanmeldung, Geburtsplanung & Einleitung | Marienhospital Bonn',
    seoText: 'So bereiten Sie Ihre Geburt im Marienhospital Bonn vor: Geburtsanmeldung online, Geburtsplanung bei Risiken, Einleitung, Akupunktur. Termine: 0228 505 2201.',
    bild: '/Hebammen Bilder/vorgeburt/446934_415242dd384f414da7debbc433c51982~mv2.webp',
    bildText: 'Hebamme tastet den Bauch einer Schwangeren im Marienhospital Bonn ab',
    popup: true,
  },
  'waehrend-der-geburt': {
    titel: 'Während der Geburt',
    seoTitel: 'Geburt im Marienhospital Bonn: PDA, Zwillinge, Beckenendlage',
    seoText: '5 Kreißsäle, Perinatalzentrum Level 1, Schmerzlinderung von Massage bis PDA. Natürliche Geburt bei Beckenendlage, Zwillingen und nach Kaiserschnitt möglich.',
    bild: '/Hebammen Bilder/geburt/446934_ff804781dba14fbe9da38c9421ddb2f4~mv2.webp',
    bildText: 'Kreißsaal im Marienhospital Bonn mit Entbindungsbett und CTG-Gerät',
    popup: true,
  },
  'nach-der-geburt': {
    titel: 'Nach der Geburt',
    seoTitel: 'Nach der Geburt: Bonding, Stillen, Wochenbett | Marienhospital Bonn',
    seoText: 'Bonding, erstes Anlegen, U1 und Wochenbettstation: So begleiten wir Sie nach der Geburt im Marienhospital Bonn. Auch ambulante Geburt möglich.',
    bild: '/Hebammen Bilder/nachgeburt/446934_78c921d93b4d47f4b6c3c6760bd5cedc~mv2.webp',
    bildText: 'Fußabdruck eines Neugeborenen, Maßband und Kamera auf dem Wickeltisch',
    popup: true,
  },
  faq: {
    titel: 'Häufig gestellte Fragen',
    seoTitel: 'Häufige Fragen zur Geburt im Marienhospital Bonn',
    seoText: 'Wann in den Kreißsaal? Was gehört in die Kliniktasche? Welche Befunde braucht eine Wassergeburt? Antworten der Hebammen am Marienhospital Bonn.',
    popup: true,
  },
  hebammenliste: {
    titel: 'Unsere Hebammen',
    untertitel: 'Finden Sie die passende Hebamme mit allen Kontaktdaten',
    seoTitel: 'Hebamme in Bonn und Umgebung finden: Vorsorge, Wochenbett, Kurse',
    seoText: 'Freiberufliche Hebammen für Bonn, Rhein-Sieg und Ahrweiler: Vorsorge, Wochenbett, Stillberatung, Akupunktur und Rückbildung. Mit Einzugsgebiet und Kontakt.',
    popup: true,
  },
  bewerbung: {
    titel: 'Werde Teil unseres Teams!',
    seoTitel: 'Stellenangebot Beleghebamme in Bonn (m/w/d) | Marienhospital Bonn',
    seoText: 'Dienstbeleghebamme (m/w/d) im Marienhospital Bonn gesucht: großes Geburtenspektrum, Perinatalzentrum Level 1, Berufsanfängerinnen willkommen. Jetzt bewerben.',
    popup: true,
  },
  'ueber-uns': {
    titel: 'Über uns',
    seoTitel: 'Unser Hebammenteam und das Dienstbelegsystem | Marienhospital Bonn',
    seoText: 'Lernen Sie die Hebammen am Marienhospital Bonn kennen: Sanne, Wald & Partnerinnen betreuen Geburten im Dienstbelegsystem rund um die Uhr.',
    popup: false,
  },
  kontakt: {
    titel: 'Kontakt',
    seoTitel: 'Kontakt und Anfahrt | Hebammen am Marienhospital Bonn',
    seoText: 'Termine für Sprechstunde und Geburtsplanung: 0228 505 2201. Zentrale: 0228 505 0. Robert-Koch-Straße 1, 53115 Bonn. Geburtsanmeldung online.',
    popup: false,
  },
} as const satisfies Record<string, Thema>;

type Thema = {
  titel: string;
  untertitel?: string;
  seoTitel: string;
  seoText: string;
  bild?: string;
  bildText?: string;
  /** true = auf der Startseite als Pop-up, false = dort ein fester Abschnitt */
  popup: boolean;
};

export type ThemaSlug = keyof typeof THEMEN;
export const SLUGS = Object.keys(THEMEN) as ThemaSlug[];
export const thema = (slug: ThemaSlug): Thema => THEMEN[slug];

export const START = {
  seoTitel: 'Hebammen am Marienhospital Bonn | Geburt, Kreißsaal, Wochenbett',
  seoText: 'Ihre Hebammen im St. Marien-Hospital Bonn: einfühlsame Begleitung vor, während und nach der Geburt. Perinatalzentrum Level 1, 5 Kreißsäle, rund um die Uhr.',
};

/** Pfad ohne basePath, z. B. /en/faq/ */
export const route = (lang: LangCode, slug?: ThemaSlug) =>
  `${lang === 'de' ? '' : `/${lang}`}/${slug ? `${slug}/` : ''}`;

/** Link im Browser, inkl. basePath (GitHub-Vorschau). */
export const pfad = (lang: LangCode, slug?: ThemaSlug) => `${BASE_PATH}${route(lang, slug)}`;
