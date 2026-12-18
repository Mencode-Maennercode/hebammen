import type { Metadata } from 'next';
import { Abschnitt, Rechtsseite } from '@/components/Rechtsseite';
import { kontakt, links } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Impressum | Hebammen am Marienhospital Bonn',
  alternates: { canonical: '/impressum/' },
  robots: { index: true, follow: false },
};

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

/** Quellen am 18.12.2026 mit den Dateien auf der Website verglichen. */
const PEXELS = [
  {
    motiv: 'Hintergrundvideo der Startseite mit Standbild',
    von: 'Kampus Production',
    url: 'https://www.pexels.com/video/close-up-video-of-a-newborn-baby-holding-a-finger-7918430/',
  },
  {
    motiv: 'Mutter mit Neugeborenem am Fenster',
    von: 'Alexander Mass',
    url: 'https://www.pexels.com/photo/mother-and-baby-bonding-in-sunlit-room-32196687/',
  },
  {
    motiv: 'Mutter mit Neugeborenem auf dem Sofa',
    von: 'Helena Lopes',
    url: 'https://www.pexels.com/photo/a-woman-is-sitting-on-a-couch-with-a-baby-27176795/',
  },
];

export default function ImpressumSeite() {
  return (
    <Rechtsseite titel="Impressum" stand="Stand: Dezember 2026">
      <Abschnitt titel="Angaben gemäß § 5 DDG">
        <p>
          {kontakt.rechtsform}
          <br />
          {kontakt.strasse}
          <br />
          {kontakt.plz} {kontakt.ort}
        </p>
        <p>
          Rechtsform: Partnerschaftsgesellschaft
          <br />
          Registergericht: Amtsgericht Bonn
          <br />
          Partnerschaftsregisternummer: PR 5457
        </p>
        <h3>Partnerinnen</h3>
        <p>
          Partnerinnen im Sinne des § 3 Abs. 2 Nr. 2 Partnerschaftsgesellschaftsgesetz (PartGG) sind die Hebammen:
        </p>
        <p className="text-gray-600">{PARTNERINNEN.join('; ')}</p>
      </Abschnitt>

      <Abschnitt titel="Kontakt">
        <p>
          Telefon: <a href="tel:+492285052205">+49 228 505 2205</a>
          <br />
          E-Mail: <a href={`mailto:${kontakt.email}`}>{kontakt.email}</a>
        </p>
      </Abschnitt>

      <Abschnitt titel="Geltungsbereich">
        <p>Dieses Impressum gilt für diese Website (www.hebammen-marienhospital-bonn.de) und für unsere Profile:</p>
        <ul className="list-disc space-y-1 ps-5">
          <li>
            Instagram: <a href={links.instagram} target="_blank" rel="noopener noreferrer">{links.instagramHandle}</a>
          </li>
          <li>
            YouTube: <a href={links.youtubeKanal} target="_blank" rel="noopener noreferrer">{kontakt.name}</a>
          </li>
        </ul>
      </Abschnitt>

      <Abschnitt titel="Berufsbezeichnung und berufsrechtliche Regelungen">
        <p>
          Gesetzliche Berufsbezeichnung: Hebamme
          <br />
          Verliehen in: Bundesrepublik Deutschland
        </p>
        <p>Es gelten die folgenden berufsrechtlichen Regelungen:</p>
        <ul className="list-disc space-y-2 ps-5">
          {REGELUNGEN.map((r) => (
            <li key={r.url}>
              {r.name}, einsehbar unter{' '}
              <a href={r.url} target="_blank" rel="noopener noreferrer">{r.quelle}</a>
            </li>
          ))}
        </ul>
      </Abschnitt>

      <Abschnitt titel="Zuständige Aufsichtsbehörde">
        <p>
          Bundesstadt Bonn, Gesundheitsamt
          <br />
          Welschnonnenstraße 2
          <br />
          53111 Bonn
          <br />
          <a href="https://www.bonn.de/vv/oe/_/Dez._II/53/Gesundheitsamt.php" target="_blank" rel="noopener noreferrer">
            Gesundheitsamt auf www.bonn.de
          </a>
        </p>
      </Abschnitt>

      <Abschnitt titel="Berufshaftpflichtversicherung">
        <p>Name und Sitz der Versicherer:</p>
        <p>
          Allianz Deutschland AG
          <br />
          Königinstraße 28, 80802 München
        </p>
        <p>
          Versicherungskammer Bayern, Versicherungsanstalt des öffentlichen Rechts
          <br />
          Maximilianstraße 53, 80530 München
        </p>
        <p>Räumlicher Geltungsbereich: Deutschland</p>
      </Abschnitt>

      <Abschnitt titel="Redaktionell verantwortlich nach § 18 Abs. 2 MStV">
        <p>
          Chaymae Al Arroudi und Rebekka Sanne
          <br />
          {kontakt.strasse}, {kontakt.plz} {kontakt.ort}
        </p>
        <p>Beide sind jeweils für sämtliche Inhalte dieser Website und unserer oben genannten Profile verantwortlich.</p>
      </Abschnitt>

      <Abschnitt titel="Verbraucherstreitbeilegung">
        <p>
          Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer
          Verbraucherschlichtungsstelle teilzunehmen.
        </p>
      </Abschnitt>

      <Abschnitt id="bewertungen" titel="Hinweis zu den Google-Bewertungen">
        <p>
          Die Bewertungen und die Durchschnittsnote auf unserer Startseite stammen von Google. Wir zeigen eine Auswahl,
          die Google uns übermittelt. Ob eine Bewertung von einer Person stammt, die wir tatsächlich betreut haben,
          prüfen wir nicht. Alle Bewertungen finden Sie in{' '}
          <a href={links.googleBewertungen} target="_blank" rel="noopener noreferrer">unserem Eintrag bei Google</a>.
        </p>
      </Abschnitt>

      <Abschnitt titel="Urheberrecht und Bildnachweise">
        <p>
          Texte, Fotos, Videos und Grafiken dieser Website sind urheberrechtlich geschützt. Eine Verwendung außerhalb
          der gesetzlichen Schranken braucht die Zustimmung der jeweiligen Rechteinhaber.
        </p>
        <ul className="list-disc space-y-2 ps-5">
          <li>
            Porträts von 19 Teammitgliedern: © Myriam Kemper,{' '}
            <a href="https://www.myriam-kemper.de" target="_blank" rel="noopener noreferrer">www.myriam-kemper.de</a>
          </li>
          <li>
            Übrige Teamfotos, Fotos aus Kreißsaal und Schwangerenambulanz, Beiträge aus unserem Instagram-Profil, Film
            „Einblicke in den Kreißsaal“ und Logo: © {kontakt.name}
          </li>
          {PEXELS.map((b) => (
            <li key={b.url}>
              {b.motiv}:{' '}
              <a href={b.url} target="_blank" rel="noopener noreferrer">{b.von} / Pexels</a>
            </li>
          ))}
          <li>Platzhalterbild bei Neuigkeiten ohne eigenes Foto: mit künstlicher Intelligenz erzeugt (Krea)</li>
        </ul>
      </Abschnitt>

      <p className="text-sm text-gray-500">
        Teile dieses Impressums beruhen auf dem{' '}
        <a
          href="https://www.e-recht24.de/impressum-generator.html"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2"
        >
          Impressum-Generator von e-recht24.de
        </a>
        .
      </p>
    </Rechtsseite>
  );
}
