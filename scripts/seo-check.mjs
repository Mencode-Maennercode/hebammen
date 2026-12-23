// Prueft den fertigen Ordner out/ auf SEO-Fehler. Aufruf nach dem Build: npm run seo:check
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'out');
const SITE = 'https://www.hebammen-marienhospital-bonn.de';
const SPRACHEN = ['de', 'en', 'tr', 'ar', 'ru', 'pl', 'fr', 'es'];
const THEMEN = ['vor-der-geburt', 'waehrend-der-geburt', 'nach-der-geburt', 'faq', 'hebammenliste', 'bewerbung', 'ueber-uns', 'kontakt'];
const KREISSSAAL = /505[\s\u00a0-]*2205/;

const fehler = [];
const melde = (wo, was) => fehler.push(`${wo}: ${was}`);
const lies = (p) => fs.readFileSync(path.join(OUT, p), 'utf8');
const entschaerft = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const datei = (url) => decodeURI(url.replace(SITE, '')).replace(/[#?].*$/, '').replace(/\/$/, '/index.html').replace(/^\//, '');
const attr = (tag, name) => entschaerft((tag.match(new RegExp(`\\s${name}="([^"]*)"`, 'i')) || [])[1] ?? '');

const seiten = SPRACHEN.flatMap((l) => ['', ...THEMEN].map((s) => ({ l, s, url: `${SITE}/${l === 'de' ? '' : `${l}/`}${s ? `${s}/` : ''}` })));
const titel = new Map(), texte = new Map(), hreflang = new Map();

for (const { l, s, url } of seiten) {
  const wo = url.replace(SITE, '');
  if (!fs.existsSync(path.join(OUT, datei(url)))) { melde(wo, 'Seite fehlt'); continue; }
  const roh = lies(datei(url));
  const html = roh.replace(/<script(?![^>]*ld\+json)[\s\S]*?<\/script>/g, '');
  const meta = (n) => attr((html.match(new RegExp(`<meta (?:name|property)="${n}"[^>]*>`)) || [''])[0], 'content');

  if (!html.includes(`<html lang="${l}" dir="${l === 'ar' ? 'rtl' : 'ltr'}"`)) melde(wo, 'lang/dir falsch');
  const h1 = html.match(/<h1\b/g)?.length ?? 0;
  if (h1 !== 1) melde(wo, `${h1} h1`);
  let ebene = 1;
  const inhalt = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
  for (const [, n] of inhalt.slice(inhalt.indexOf('<h1')).matchAll(/<h([1-6])\b/g)) {
    if (+n > ebene + 1) { melde(wo, `Ueberschrift springt von h${ebene} auf h${n}`); break; }
    ebene = +n;
  }

  const t = entschaerft((html.match(/<title>([^<]*)/) || [])[1] ?? ''), d = meta('description');
  if (t.length < 15 || t.length > 75) melde(wo, `Titel hat ${t.length} Zeichen`);
  if (d.length < 70 || d.length > 170) melde(wo, `Beschreibung hat ${d.length} Zeichen`);
  if (titel.has(t)) melde(wo, `Titel doppelt mit ${titel.get(t)}`); titel.set(t, wo);
  if (texte.has(d)) melde(wo, `Beschreibung doppelt mit ${texte.get(d)}`); texte.set(d, wo);
  if (!meta('og:image') || !fs.existsSync(path.join(OUT, datei(meta('og:image'))))) melde(wo, 'Vorschaubild fehlt');
  if (/noindex/.test(meta('robots')) && process.env.GITHUB_PAGES !== 'true') melde(wo, 'steht auf noindex');

  const canonical = attr((html.match(/<link rel="canonical"[^>]*>/) || [''])[0], 'href');
  if (canonical !== url) melde(wo, `Canonical ist ${canonical}`);
  hreflang.set(url, Object.fromEntries([...html.matchAll(/<link rel="alternate"[^>]*>/g)].map(([x]) => [attr(x, 'hrefLang'), attr(x, 'href')])));

  const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (ld.length !== 1) melde(wo, `${ld.length} JSON-LD-Bloecke`);
  for (const [, j] of ld) {
    try {
      const graph = JSON.parse(j)['@graph'].map((g) => g['@type']);
      for (const typ of ['Midwifery', 'WebSite', ...(s ? ['BreadcrumbList'] : []), ...(s === 'faq' ? ['FAQPage'] : [])]) if (!graph.includes(typ)) melde(wo, `JSON-LD ohne ${typ}`);
    } catch { melde(wo, 'JSON-LD ungueltig'); }
    if (KREISSSAAL.test(j) || j.includes('5052205')) melde(wo, 'Kreisssaal-Nummer in JSON-LD');
  }
  if (KREISSSAAL.test(d) || KREISSSAAL.test(t)) melde(wo, 'Kreisssaal-Nummer in Titel/Beschreibung');

  for (const [, ziel] of html.matchAll(/\s(?:href|src)="(\/[^"]*)"/g)) {
    if (!fs.existsSync(path.join(OUT, datei(entschaerft(ziel))))) melde(wo, `toter Link ${ziel}`);
  }
  for (const [bild] of inhalt.matchAll(/<img\b[^>]*>/g)) if (!/\salt="/.test(bild)) melde(wo, 'Bild ohne alt');

  const start = l === 'de' ? '/' : `/${l}/`;
  if (s && (html.match(new RegExp(`href="${start}"`, 'g'))?.length ?? 0) < 2) melde(wo, 'kein Weg zur Startseite');
  if (!s) for (const x of THEMEN.slice(0, 6)) if (!html.includes(`href="${start}${x}/"`)) melde(wo, `Startseite verlinkt ${x} nicht`);
}

for (const [url, alle] of hreflang) {
  if (Object.keys(alle).length !== SPRACHEN.length + 1) melde(url, `${Object.keys(alle).length} hreflang statt ${SPRACHEN.length + 1}`);
  for (const ziel of Object.values(alle)) if (!Object.values(hreflang.get(ziel) ?? {}).includes(url)) melde(url, `hreflang nicht erwidert von ${ziel}`);
}

// Fachbegriffe, die frueher nur in Pop-ups standen
const muss = {
  'vor-der-geburt': ['Geburtseinleitung', 'Geburtsplanung', 'Akupunktur', 'Geburtsanmeldung'],
  'waehrend-der-geburt': ['Perinatalzentrum Level 1', 'VBAC', 'Periduralanästhesie', 'Beckenendlage'],
  'nach-der-geburt': ['Bonding', 'Ambulante Geburt', 'Wochenbettstation', 'Stoffwechselscreening'],
  faq: ['Wassergeburt', 'Kliniktasche', 'Hepatitis-C'],
  hebammenliste: ['Meckenheim', 'Hebammen-Ambulanz Bonn'],
  bewerbung: ['Dienstbeleghebamme', 'Drei-Schicht-System'],
  'ueber-uns': ['Dienstbelegsystem', 'Franziska Wald'],
  kontakt: ['Robert-Koch-Straße 1', '2201'],
};
for (const [s, worte] of Object.entries(muss)) {
  const p = `${s}/index.html`;
  if (!fs.existsSync(path.join(OUT, p))) continue;
  const html = lies(p).replace(/<script[\s\S]*?<\/script>/g, '');
  for (const w of worte) if (!html.includes(w)) melde(`/${s}/`, `Text fehlt im HTML: ${w}`);
}

// Pop-up und Unterseite muessen denselben Inhalt holen
for (const f of ['Popups.tsx', 'Unterseite.tsx']) {
  const q = fs.readFileSync(path.join(ROOT, 'src', 'components', f), 'utf8');
  if (!/const Inhalt = INHALTE\[/.test(q) || !/<Inhalt ebene=/.test(q)) melde(f, 'nutzt nicht den gemeinsamen Inhalt aus INHALTE');
}

const sitemap = lies('sitemap.xml'), robots = lies('robots.txt'), llms = lies('llms.txt');
const locs = [...sitemap.matchAll(/<loc>([^<]*)/g)].map((m) => m[1]);
for (const { url } of seiten) if (!locs.includes(url)) melde('sitemap.xml', `${url} fehlt`);
for (const url of locs) if (!fs.existsSync(path.join(OUT, datei(url)))) melde('sitemap.xml', `${url} gibt es nicht`);
if (!robots.includes(`Sitemap: ${SITE}/sitemap.xml`) || /Disallow: \/\s/.test(robots)) melde('robots.txt', 'Inhalt pruefen');
if (KREISSSAAL.test(llms)) melde('llms.txt', 'Kreisssaal-Nummer enthalten');
for (const f of ['.htaccess', '404.html']) if (!fs.existsSync(path.join(OUT, f))) melde(f, 'fehlt in out/');

// Rechtsseiten: Entwurfs-Markierungen duerfen nie auf die echte Domain
if (process.env.GITHUB_PAGES !== 'true') for (const f of ['impressum', 'datenschutz']) {
  const html = lies(`${f}/index.html`);
  if (/data-hinweis="[^"]*" data-art="[^"]*"(?! data-live)/.test(html) || !html.includes('<div data-live="weg">'))
    melde(`/${f}/`, 'Entwurfs-Markierungen sichtbar: mit "npm run build:live" bauen');
}

if (fehler.length) { console.error(`${fehler.length} SEO-Fehler:\n` + fehler.map((f) => `- ${f}`).join('\n')); process.exit(1); }
console.log(`SEO in Ordnung: ${seiten.length} Seiten, ${locs.length} Adressen in der Sitemap.`);
