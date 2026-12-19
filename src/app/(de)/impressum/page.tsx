import type { Metadata } from 'next';
import { Abschnitt, Rechtsseite } from '@/components/Rechtsseite';
import { Gelb, Neu, Weg } from '@/components/Entwurf';
import { EntwurfFenster } from '@/components/EntwurfFenster';
import { kontakt, links } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Impressum | Hebammen am Marienhospital Bonn',
  alternates: { canonical: '/impressum/' },
  robots: { index: true, follow: false },
};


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
    <Rechtsseite titel="Impressum">
      <EntwurfFenster />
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
          folgendes Profil:
        </p>
        <ul className="list-disc space-y-1 ps-5">
          <li>
            Instagram: <a href={links.instagram} target="_blank" rel="noopener noreferrer">{links.instagramHandle}</a>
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

      <Neu hinweis="Ergänzt: Die Fotografin muss bei ihren Porträts genannt werden. Die Pexels-Urheber stehen auf Wunsch freiwillig dabei (Pexels verlangt keine Nennung). Das Platzhalterbild ist in Gebrauch (Beitrag „Neue Website“ hat kein eigenes Foto)." block>
        <Abschnitt titel="Bildnachweis">
          <ul className="list-disc space-y-2 ps-5">
            <li>
              Porträts von 19 Teammitgliedern: © Myriam Kemper,{' '}
              <a href="https://www.myriam-kemper.de" target="_blank" rel="noopener noreferrer">www.myriam-kemper.de</a>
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
      </Neu>

    </Rechtsseite>
  );
}
