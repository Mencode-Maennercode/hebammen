import content from '@/data/content.json';
import { LANGUAGES } from '@/i18n/sprachen';
import { oeffentlicheFaq, url } from '@/lib/seo';
import { kontakt, links } from '@/lib/site';
import { SLUGS, START, thema } from '@/lib/themen';

export const dynamic = 'force-static';

export const GET = () =>
  new Response(`# ${kontakt.name}

> ${START.seoText}

${kontakt.nameLang} ist eine Partnerschaft freiberuflicher Hebammen im St. Marien-Hospital Bonn (GFO Kliniken Bonn). Das Team betreut Geburten im Dienstbelegsystem in drei Schichten; ${content.team.length} Hebammen sind auf der Website vorgestellt.

## Kontakt

- Adresse: ${kontakt.strasse}, ${kontakt.plz} ${kontakt.ort}
- Termine Sprechstunde und Geburtsplanung: ${kontakt.termine.anzeige}
- Zentrale des Krankenhauses: ${kontakt.pforte.anzeige}
- E-Mail: ${kontakt.email}
- Geburtsanmeldung: ${links.geburtsanmeldung}

## Seiten

${SLUGS.map((s) => `- [${thema(s).titel}](${url('de', s)}): ${thema(s).seoText}`).join('\n')}

## Häufige Fragen

${oeffentlicheFaq.map((f) => `### ${f.frage}\n\n${f.antwort}`).join('\n\n')}

## Sprachen

${LANGUAGES.map((l) => `- [${l.name}](${url(l.code)})`).join('\n')}
`);
