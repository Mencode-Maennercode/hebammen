import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { Abschnitt, Rechtsseite } from '@/components/Rechtsseite';
import { kontakt, links } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Impressum | Hebammen am Marienhospital Bonn',
  alternates: { canonical: '/impressum/' },
  robots: { index: true, follow: false },
};

/**
 * Entwurfs-Markierungen (vor Veroeffentlichung alle entfernen, Weg-Teile loeschen):
 * Gelb = fraglich, Neu (gruen) = ergaenzt, Weg (rot, durchgestrichen) = gestrichen.
 */
type Mark = { hinweis: string; children: ReactNode; block?: boolean };
function markiere(klasse: string, { hinweis, children, block }: Mark) {
  const Tag = block ? 'div' : 'span';
  return (
    <Tag title={hinweis} tabIndex={0} className={`cursor-help rounded px-1 ${klasse}`}>
      {children}
    </Tag>
  );
}
const Gelb = (p: Mark) => markiere('bg-yellow-200 text-gray-900', p);
const Neu = (p: Mark) => markiere('bg-green-200 text-gray-900', p);
const Weg = (p: Mark) => markiere('bg-red-100 text-gray-500 line-through', p);

const NUR_AUF_WEBSITE = [
  'El Khawaga, Amira', 'Stomps, Felicitas', 'Sambale, Julia', 'von Johnston, Leonie', 'Lüpertz, Tina', 'Wilke, Tina',
];

const PARTNERINNEN = [
  'Al Arroudi, Chaymae', 'Bauch, Susanne', 'Becker, Manuela', 'Bijaleh, Lea', 'Brenner, Silke',
  'Fenske, Leonie', 'Hehnke, Jill', 'Karkos, Rahel', 'Leydecker, Vivien', 'Lichtenthal, Anna',
  'Marc, Annika', 'Micha, Christiane', 'Raes, Ana', 'Reis, Jolanta', 'Sanne, Rebekka',
  'Schmellekamp, Stefanie', 'Thielmann, Katharina', 'Wald, Franziska', 'Walter, Valentina',
  'Werner, Laura', 'Zerwas, Heike',
];

/** Links fuehren auf die jeweils geltende Fassung (geprueft am 18.12.2026). */
const REGELUNGEN = [
  {
    name: 'Gesetz über das Studium und den Beruf von Hebammen (Hebammengesetz – HebG)',
    url: 'https://www.gesetze-im-internet.de/hebg_2020/index.html',
    quelle: 'gesetze-im-internet.de',
  },
  {
    name: 'Studien- und Prüfungsverordnung für Hebammen (HebStPrV)',
    url: 'https://www.gesetze-im-internet.de/hebstprv/BJNR003900020.html',
    quelle: 'gesetze-im-internet.de',
  },
  {
    name: 'Landesgesetz über den Beruf der Hebammen (Landeshebammengesetz – LHebG NRW)',
    url: 'https://recht.nrw.de/lrgv/gesetz/15122026-landeshebammengesetz-lhebg-nrw/',
    quelle: 'recht.nrw.de',
  },
  {
    name: 'Berufsordnung für Hebammen (HebBO NRW)',
    url: 'https://recht.nrw.de/lrgv/rechtsverordnung/02032022-berufsordnung-fuer-hebammen-hebbo-nrw/',
    quelle: 'recht.nrw.de',
  },
  {
    name: 'Hebammengebührenordnung Nordrhein-Westfalen (HebGO NRW)',
    url: 'https://recht.nrw.de/lrgv/rechtsverordnung/01112025-hebammengebuehrenordnung-nordrhein-westfalen/',
    quelle: 'recht.nrw.de',
  },
];

export default function ImpressumSeite() {
  return (
    <Rechtsseite titel="Impressum">
      <p className="rounded-xl bg-gray-100 p-3 text-sm text-gray-800">
        Entwurf, Maus über die Markierung für den Grund:{' '}
        <span className="rounded bg-yellow-200 px-1">fraglich</span>{' '}
        <span className="rounded bg-green-200 px-1">ergänzt</span>{' '}
        <span className="rounded bg-red-100 px-1 line-through">gestrichen</span>
      </p>

      <Abschnitt
        titel={
          <>
            Angaben gemäß § <Weg hinweis="Gestrichen: Das TMG gibt es seit Mai 2024 nicht mehr.">5 TMG</Weg>{' '}
            <Neu hinweis="Ergänzt: Nachfolger des TMG seit Mai 2024 (Digitale-Dienste-Gesetz).">5 DDG</Neu>
          </>
        }
      >
        <p>
          <Gelb hinweis="Name uneinheitlich: Altes Impressum oben ohne „Bonn“, im Seitenfuß der alten Seite „Hebammen am Marienhospital Bonn – Sanne, Wald & Partnerinnen“. Muss exakt dem Partnerschaftsregister (PR 5457) entsprechen.">
            {kontakt.rechtsform}
          </Gelb>
          <br />
          {kontakt.strasse}
          <br />
          {kontakt.plz} {kontakt.ort}
        </p>
        <p>
          <Neu hinweis="Ergänzt: Die Rechtsform steht nur im Namen, eine eigene Zeile ist klarer." block>
            Rechtsform: Partnerschaftsgesellschaft
          </Neu>
          Registergericht: Amtsgericht Bonn
          <br />
          Partnerschaftsregisternummer: PR 5457
        </p>
        <p>
          <Weg hinweis="Gestrichen: Wortlaut ersetzt (siehe grün), inhaltlich gleich. Alt: „Partner iSd § 3 Abs. 2 Ziff. 2 PartGG der Hebammen am Marienhospital Bonn – Sanne, Wald und Partnerinnen sind die Hebammen:“">
            Partner iSd § 3 Abs. 2 Ziff. 2 Partnerschaftsgesellschaftsgesetz der Hebammen am Marienhospital Bonn - Sanne, Wald und Partnerinnen sind die Hebammen:
          </Weg>{' '}
          <Neu hinweis="Ergänzt: gleiche Aussage, lesbarer und ohne doppelte Nennung des Namens.">
            Partnerinnen im Sinne des § 3 Abs. 2 Nr. 2 Partnerschaftsgesellschaftsgesetz (PartGG) sind die Hebammen:
          </Neu>
        </p>
        <p>
          {PARTNERINNEN.filter((n) => n !== 'Hehnke, Jill').join('; ')};{' '}
          <Gelb hinweis="Schreibweise: Altes Impressum „Henke“, auf der Website „Hehnke“. Ich habe Hehnke übernommen, bitte bestätigen.">
            Hehnke, Jill
          </Gelb>
          {NUR_AUF_WEBSITE.map((n) => (
            <Gelb key={n} hinweis="Steht im Team auf der Website, aber nicht in der alten Partnerliste. Partnerin (dann so lassen) oder angestellt (dann hier streichen)?">
              {' '}{n};
            </Gelb>
          ))}
        </p>
      </Abschnitt>

      <Abschnitt titel="Kontakt">
        <p>
          Telefon:{' '}
          <Weg hinweis="Gestrichen: Schreibweise vereinheitlicht.">+49 (0) 2285052205</Weg>{' '}
          <Gelb hinweis="Das ist die Kreißsaal-Durchwahl (im alten Impressum so beschriftet). Soll die im Impressum stehen oder gibt es eine Büronummer? Dort muss jemand erreichbar sein.">
            <a href="tel:+492285052205">+49 228 505 2205</a>
          </Gelb>
          <br />
          E-Mail: <a href={`mailto:${kontakt.email}`}>{kontakt.email}</a>
        </p>
      </Abschnitt>

      <Abschnitt titel="Geltungsbereich">
        <p>
          Dieses Impressum gilt für diese Website (
          <Weg hinweis="Gestrichen: Die Adresse lautet mit www.">hebammen-marienhospital-bonn.de</Weg>
          <Neu hinweis="Ergänzt: tatsächliche Adresse der Website.">www.hebammen-marienhospital-bonn.de</Neu>) und für
          folgende Profile:
        </p>
        <ul className="list-disc space-y-1 ps-5">
          <li>
            Instagram: <a href={links.instagram} target="_blank" rel="noopener noreferrer">{links.instagramHandle}</a>
          </li>
          <li>
            <Gelb hinweis="Im alten Impressum stand nur Instagram. YouTube ist neu: Gibt es den Kanal, wer betreut ihn, und decken die redaktionell Verantwortlichen ihn ab? Sonst Zeile löschen.">
              YouTube: <a href={links.youtubeKanal} target="_blank" rel="noopener noreferrer">{kontakt.name}</a>
            </Gelb>
          </li>
        </ul>
      </Abschnitt>

      <Abschnitt titel="Aufsichtsbehörde">
        <p>
          Gesundheitsamt der Bundesstadt Bonn
          <br />
          Welschnonnenstraße 2
          <br />
          53111 Bonn
          <br />
          <a href="https://www.bonn.de/vv/oe/_/Dez._II/53/Gesundheitsamt.php" target="_blank" rel="noopener noreferrer">
            https://www.bonn.de/vv/oe/_/Dez._II/53/Gesundheitsamt.php
          </a>
        </p>
      </Abschnitt>

      <Abschnitt titel="Berufsbezeichnung und berufsrechtliche Regelungen">
        <p>
          Berufsbezeichnung: Hebamme
          <br />
          Verliehen in: Deutschland
        </p>
        <p>Es gelten folgende berufsrechtliche Regelungen:</p>
        <Neu hinweis="Ergänzt/geändert: Die alten Links (recht.nrw.de „br_text_anzeigen?v_id=…“) zeigen auf überholte Fassungen. Diese hier sind am 18.12.2026 geprüft und führen auf die geltende Fassung." block>
          <ul className="list-disc space-y-2 ps-5">
            {REGELUNGEN.map((r) => (
              <li key={r.url}>
                {r.name}, einsehbar unter{' '}
                <a href={r.url} target="_blank" rel="noopener noreferrer">{r.quelle}</a>
              </li>
            ))}
          </ul>
        </Neu>
      </Abschnitt>

      <Abschnitt titel="Angaben zur Berufshaftpflichtversicherung">
        <p>Name und Sitz der Versicherer:</p>
        <p>
          <Gelb hinweis="Aus dem alten Impressum übernommen. Von Rebekka bestätigen lassen, dass beide Versicherer noch gelten.">
            Allianz Deutschland AG, Königinstraße 28, 80802 München
          </Gelb>
          <br />
          Versicherungskammer Bayern, Versicherungsanstalt des öffentlichen Rechts, Maximilianstraße 53, 80530 München
        </p>
        <p>Geltungsraum der Versicherung: Deutschland</p>
      </Abschnitt>

      <Abschnitt titel="Redaktionell verantwortlich">
        <p>
          Verantwortlich für die redaktionellen Inhalte dieser Website und der über diese Website aufrufbaren
          redaktionellen Inhalte im sozialen Netzwerk Instagram ({links.instagramHandle}) ist
        </p>
        <p>
          <Weg hinweis="Gestrichen: Nur noch Rebekka Sanne ist verantwortlich.">Chaymae Al Arroudi und</Weg>{' '}
          <Neu hinweis="Geändert: Rebekka Sanne als alleinige Verantwortliche.">Rebekka Sanne</Neu>
          <br />
          {kontakt.strasse}, {kontakt.plz} {kontakt.ort}
        </p>
      </Abschnitt>

      <Abschnitt titel="Verbraucherstreitbeilegung">
        <p>
          Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle
          teilzunehmen.
        </p>
        <Weg hinweis="Gestrichen: Quellenhinweis auf den Generator. Nur ok, wenn der Text nicht mehr aus dem Generator stammt oder eine Pro-Lizenz besteht (bei Pro-Lizenz gar nicht nötig)." block>
          Quelle: https://www.e-recht24.de/impressum-generator.html
        </Weg>
      </Abschnitt>

      <Neu hinweis="Ergänzt: Pflichthinweis zu Bewertungen (§ 5b Abs. 3 UWG). Die Startseite verlinkt hierher." block>
        <Abschnitt id="bewertungen" titel="Hinweis zu den Google-Bewertungen">
          <p>
            Die Bewertungen und die Durchschnittsnote auf unserer Startseite stammen von Google. Wir zeigen eine
            Auswahl. Ob eine Bewertung von einer Person stammt, die wir betreut haben, prüfen wir nicht. Alle
            Bewertungen finden Sie in{' '}
            <a href={links.googleBewertungen} target="_blank" rel="noopener noreferrer">unserem Eintrag bei Google</a>.
          </p>
        </Abschnitt>
      </Neu>

      <Neu hinweis="Ergänzt: Die Fotografin muss bei ihren Porträts genannt werden." block>
        <Abschnitt titel="Bildnachweis">
          <p>
            Porträts von 19 Teammitgliedern: © Myriam Kemper,{' '}
            <a href="https://www.myriam-kemper.de" target="_blank" rel="noopener noreferrer">www.myriam-kemper.de</a>
          </p>
        </Abschnitt>
      </Neu>

      <Weg hinweis="Gestrichen aus dem Entwurf (nicht nötig): allgemeiner Urheberrechts-Absatz, Pexels-Nachweise (Pexels verlangt keine Nennung), Zeile „Übrige Teamfotos … © Hebammen am Marienhospital Bonn“, Hinweis auf KI-Platzhalterbild und der „Stand: Dezember 2026“." block>
        Urheberrecht und Bildnachweise: Pexels (3 Motive), eigene Fotos, KI-Platzhalterbild, Stand: Dezember 2026
      </Weg>
    </Rechtsseite>
  );
}
