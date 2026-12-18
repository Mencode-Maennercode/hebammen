import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Abschnitt, Rechtsseite } from '@/components/Rechtsseite';
import { CookieEinstellungen } from '@/components/Einwilligung';
import { emailBeiIonos, kontakt, links } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Datenschutz | Hebammen am Marienhospital Bonn',
  alternates: { canonical: '/datenschutz/' },
  robots: { index: true, follow: false },
};

const Extern = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
);

const GoogleDatenschutz = () => (
  <Extern href="https://policies.google.com/privacy?hl=de">Datenschutzerklärung von Google</Extern>
);

// Reihenfolge = Nummerierung. Wer an der Technik etwas aendert (neuer Dienst,
// neuer Speicherwert im Browser), muss den passenden Abschnitt hier mitziehen.
const ABSCHNITTE: { id: string; titel: string; inhalt: ReactNode }[] = [
  {
    id: 'ueberblick',
    titel: 'Das Wichtigste auf einen Blick',
    inhalt: (
      <>
        <ul className="list-disc space-y-2 ps-5">
          <li>Wir werten Ihren Besuch nicht aus und setzen keine Cookies für Statistik oder Werbung.</li>
          <li>
            Schriften, Bilder, das Hintergrundvideo, unsere Instagram-Vorschau und die Google-Bewertungen liefern wir
            vom eigenen Webspace aus. Dabei entsteht keine Verbindung zu Google oder Meta.
          </li>
          <li>
            Google Maps und YouTube werden erst geladen, wenn Sie zustimmen. Ihre Wahl ändern Sie jederzeit hier:{' '}
            <CookieEinstellungen className="text-brand underline underline-offset-2" />
          </li>
          <li>Es gibt hier kein Kontaktformular, kein Benutzerkonto, keinen Newsletter und keine Werbung.</li>
        </ul>
        <p>
          Diese Erklärung gilt für den Besuch dieser Website, für die Kontaktaufnahme mit uns, für Bewerbungen und für
          unsere Profile bei Instagram und YouTube. Sie gilt nicht für die Verarbeitung Ihrer Daten im Rahmen der
          Behandlung selbst.
        </p>
      </>
    ),
  },
  {
    id: 'verantwortliche',
    titel: 'Verantwortliche',
    inhalt: (
      <>
        <p>Verantwortlich im Sinne der Datenschutz-Grundverordnung (DSGVO) sind:</p>
        <p>
          {kontakt.rechtsform}
          <br />
          {kontakt.strasse}
          <br />
          {kontakt.plz} {kontakt.ort}
          <br />
          Telefon: <a href={`tel:${kontakt.termine.tel}`}>{kontakt.termine.anzeige}</a>
          <br />
          E-Mail: <a href={`mailto:${kontakt.email}`}>{kontakt.email}</a>
        </p>
      </>
    ),
  },
  {
    id: 'hosting',
    titel: 'Hosting und Server-Logfiles',
    inhalt: (
      <>
        <p>
          Diese Website liegt bei der netcup GmbH, Emmy-Noether-Straße 10, 76131 Karlsruhe. Bei jedem Aufruf übermittelt
          Ihr Browser technisch notwendige Daten, die der Webserver in Logfiles speichert:
        </p>
        <ul className="list-disc space-y-1 ps-5">
          <li>IP-Adresse,</li>
          <li>Datum und Uhrzeit des Zugriffs,</li>
          <li>aufgerufene Seite oder Datei, übertragene Datenmenge und Statuscode,</li>
          <li>zuvor besuchte Seite (Referrer),</li>
          <li>Browser und Betriebssystem.</li>
        </ul>
        <p>
          Wir brauchen diese Daten, um die Website auszuliefern, Störungen zu beheben und Angriffe abzuwehren. Das ist
          unser berechtigtes Interesse (Art. 6 Abs. 1 lit. f DSGVO). Die Logfiles werden nach spätestens 14 Tagen
          gelöscht. Nur wenn ein Angriff aufgeklärt werden muss, bewahren wir die betroffenen Einträge bis zum Abschluss
          auf.
        </p>
        <p>
          Mit netcup haben wir einen Vertrag zur Auftragsverarbeitung nach Art. 28 DSGVO geschlossen. netcup setzt als
          weitere Auftragsverarbeiter Unternehmen der Anexia-Gruppe in Deutschland und Österreich ein (Anexia Holding
          GmbH und Anexia Cloud Solutions GmbH). Mehr dazu in der{' '}
          <Extern href="https://www.netcup.com/de/kontakt/datenschutzerklaerung">Datenschutzerklärung von netcup</Extern>.
        </p>
        <p>
          Die Verbindung zu dieser Website ist mit TLS verschlüsselt. Sie erkennen das an „https://“ in der Adresszeile.
        </p>
      </>
    ),
  },
  {
    id: 'cloudflare',
    titel: 'Schutz und Auslieferung über Cloudflare',
    inhalt: (
      <>
        <p>
          Zwischen Ihrem Browser und unserem Webspace steht das Netz der Cloudflare, Inc., 101 Townsend Street, San
          Francisco, CA 94107, USA. Alle Aufrufe dieser Website laufen darüber. Cloudflare wehrt Angriffe ab, liefert
          Dateien schneller aus und verwaltet die Adresseinträge (DNS) unserer Domain.
        </p>
        <p>
          Cloudflare verarbeitet dabei Ihre IP-Adresse, Datum und Uhrzeit, die aufgerufene Adresse, Angaben zu Browser
          und Betriebssystem sowie sicherheitsbezogene Verbindungsdaten. Damit Cloudflare Angriffe erkennen kann, wird die
          Verschlüsselung dort kurz aufgehoben und für den Weg zu unserem Webspace neu aufgebaut. E-Mails an uns laufen
          nicht über Cloudflare.
        </p>
        <p>
          Rechtsgrundlage ist unser berechtigtes Interesse an einer sicheren, schnellen und ausfallsicheren Website
          (Art. 6 Abs. 1 lit. f DSGVO). Cloudflare arbeitet für uns als Auftragsverarbeiter nach Art. 28 DSGVO. Grundlage
          ist der{' '}
          <Extern href="https://www.cloudflare.com/cloudflare-customer-dpa/">Auftragsverarbeitungsvertrag von Cloudflare</Extern>.
        </p>
        <p>
          Cloudflare betreibt Server weltweit, in der Regel antwortet ein Standort in Ihrer Nähe. Daten können aber auch in
          die USA gelangen. Cloudflare ist nach dem EU-US Data Privacy Framework zertifiziert (Art. 45 DSGVO). Ergänzend
          gelten die Standardvertragsklauseln der Europäischen Kommission (Art. 46 DSGVO). Mehr dazu in der{' '}
          <Extern href="https://www.cloudflare.com/de-de/privacypolicy/">Datenschutzrichtlinie von Cloudflare</Extern>.
        </p>
        <p>
          Hält Cloudflare einen Aufruf für verdächtig, kann es eine Sicherheitsprüfung anzeigen und dafür technisch
          notwendige Cookies setzen (siehe Abschnitt „Cookies und Speicher in Ihrem Browser“).
        </p>
      </>
    ),
  },
  {
    id: 'kontakt',
    titel: 'Kontakt per E-Mail oder Telefon',
    inhalt: (
      <>
        <p>
          Wenn Sie uns schreiben oder anrufen, verarbeiten wir Ihre Angaben (zum Beispiel Name, Kontaktdaten, Anliegen),
          um Ihre Anfrage zu beantworten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, wenn es um eine Behandlung oder
          deren Vorbereitung geht. In allen anderen Fällen ist es unser berechtigtes Interesse an der Beantwortung
          (Art. 6 Abs. 1 lit. f DSGVO).
        </p>
        <p>
          Teilen Sie uns Gesundheitsdaten mit, zum Beispiel zu Ihrer Schwangerschaft, verarbeiten wir diese auf Grundlage
          von Art. 9 Abs. 2 lit. h und Abs. 3 DSGVO in Verbindung mit § 22 Abs. 1 Nr. 1 lit. b BDSG. Wir unterliegen der
          beruflichen Schweigepflicht (§ 203 StGB).
        </p>
        <p>
          <strong>Bitte beachten Sie:</strong> E-Mails sind in der Regel nicht Ende-zu-Ende-verschlüsselt. Senden Sie uns
          deshalb keine Befunde oder ausführlichen medizinischen Angaben per E-Mail, sondern rufen Sie uns an.
        </p>
        <p>
          Unsere E-Mail-Postfächer liegen bei der netcup GmbH (siehe Abschnitt „Hosting und Server-Logfiles“).
          {emailBeiIonos && (
            <>
              {' '}Bis der Umzug unserer Postfächer abgeschlossen ist, werden E-Mails noch von der IONOS SE, Elgendorfer
              Straße 57, 56410 Montabaur, verarbeitet (
              <Extern href="https://www.ionos.de/terms-gtc/datenschutzerklaerung/">Datenschutzerklärung von IONOS</Extern>
              ).
            </>
          )}
        </p>
        <p>
          Wir löschen Ihre Anfrage, sobald sie erledigt ist und keine gesetzliche Aufbewahrungspflicht besteht. Wird eine
          Nachricht Teil der Behandlungsakte, bewahren wir sie zehn Jahre nach Abschluss der Behandlung auf (§ 630f
          Abs. 3 BGB).
        </p>
      </>
    ),
  },
  {
    id: 'bewerbung',
    titel: 'Bewerbungen',
    inhalt: (
      <>
        <p>
          Wenn Sie sich per E-Mail bei uns bewerben, verarbeiten wir die Daten aus Ihrer Bewerbung (zum Beispiel
          Kontaktdaten, Lebenslauf, Zeugnisse, Berufsurkunde), um über eine Zusammenarbeit zu entscheiden.
          Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, bei einem Beschäftigungsverhältnis zusätzlich § 26 BDSG.
        </p>
        <p>
          Zugriff haben nur die Personen in unserem Team, die am Auswahlverfahren beteiligt sind. Kommt keine
          Zusammenarbeit zustande, löschen wir Ihre Unterlagen spätestens sechs Monate nach der Absage. Bis dahin brauchen
          wir sie, um uns gegen mögliche Ansprüche verteidigen zu können (berechtigtes Interesse, Art. 6 Abs. 1 lit. f
          DSGVO). Länger bewahren wir sie nur mit Ihrer Einwilligung auf.
        </p>
      </>
    ),
  },
  {
    id: 'google-maps',
    titel: 'Google Maps (nur mit Einwilligung)',
    inhalt: (
      <>
        <p>
          Im Kontaktbereich können Sie eine Karte von Google Maps anzeigen lassen. Anbieter ist die Google Ireland
          Limited, Gordon House, Barrow Street, Dublin 4, Irland. Die Karte wird erst geladen, wenn Sie im Cookie-Banner
          auf „Akzeptieren“ oder direkt auf „Karte laden“ klicken. Vorher besteht keine Verbindung zu Google.
        </p>
        <p>
          Beim Laden erhält Google Ihre IP-Adresse, Angaben zu Browser und Gerät und die Information, dass Sie unsere
          Website besucht haben. Google kann Cookies setzen, Schriften nachladen und die Daten Ihrem Google-Konto
          zuordnen, wenn Sie angemeldet sind. Auf diese Verarbeitung haben wir keinen Einfluss. Mehr dazu in der{' '}
          <GoogleDatenschutz />.
        </p>
        <p>
          Rechtsgrundlage ist Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG). Zum Widerruf und zur
          Übermittlung in die USA siehe Abschnitt „Einwilligung, Widerruf und Daten in den USA“.
        </p>
      </>
    ),
  },
  {
    id: 'youtube',
    titel: 'YouTube (nur mit Einwilligung)',
    inhalt: (
      <>
        <p>
          Unser Film „Einblicke in den Kreißsaal“ liegt bei YouTube. Anbieter ist ebenfalls die Google Ireland Limited.
          Wir binden den Film im erweiterten Datenschutzmodus ein (youtube-nocookie.com). Er wird erst geladen, wenn Sie
          im Cookie-Banner auf „Akzeptieren“ oder direkt auf „Film abspielen“ klicken.
        </p>
        <p>
          Beim Laden erhält Google Ihre IP-Adresse, Angaben zu Browser und Gerät und die Information, welchen Film Sie auf
          welcher Website ansehen. YouTube kann dabei Daten in Ihrem Browser speichern und auslesen. Auf diese
          Verarbeitung haben wir keinen Einfluss. Mehr dazu in der <GoogleDatenschutz />.
        </p>
        <p>
          Rechtsgrundlage ist Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG). Auch hier gilt der
          folgende Abschnitt zum Widerruf und zu Daten in den USA.
        </p>
      </>
    ),
  },
  {
    id: 'einwilligung',
    titel: 'Einwilligung, Widerruf und Daten in den USA',
    inhalt: (
      <>
        <p>
          Ihre Einwilligung ist freiwillig. Ohne sie bleiben nur Karte und Film ausgeblendet, alles andere können Sie
          uneingeschränkt nutzen. Sie können die Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen: Öffnen Sie
          die <CookieEinstellungen className="text-brand underline underline-offset-2" /> und wählen Sie „Ablehnen“. Haben
          Sie nur einen einzelnen Inhalt per Klick geladen, genügt es, die Seite neu zu laden. Cookies, die Google bereits
          gesetzt hat, löschen Sie in den Einstellungen Ihres Browsers.
        </p>
        <p>
          Google kann Daten auch in den USA durch die Google LLC verarbeiten. Die Google LLC ist nach dem EU-US Data
          Privacy Framework zertifiziert. Für zertifizierte Unternehmen hat die Europäische Kommission ein angemessenes
          Datenschutzniveau festgestellt (Art. 45 DSGVO). Die Zertifizierung können Sie auf{' '}
          <Extern href="https://www.dataprivacyframework.gov/list">www.dataprivacyframework.gov</Extern> prüfen.
        </p>
      </>
    ),
  },
  {
    id: 'bewertungen',
    titel: 'Google-Bewertungen auf unserer Startseite',
    inhalt: (
      <>
        <p>
          Auf der Startseite zeigen wir eine Auswahl öffentlicher Bewertungen aus unserem Google-Eintrag. Wir rufen sie
          beim Erstellen der Website über eine Schnittstelle von Google ab und liefern sie vom eigenen Webspace aus. Bei
          Ihrem Besuch entsteht deshalb keine Verbindung zu Google.
        </p>
        <p>
          <strong>Wenn Sie uns bei Google bewertet haben,</strong> verarbeiten wir dabei den von Ihnen gewählten
          Anzeigenamen, die Sternezahl, den Text und das ungefähre Alter der Bewertung. Für die anderen Sprachfassungen
          lassen wir den Text ohne Ihren Namen mit dem Dienst Google Gemini übersetzen. Rechtsgrundlage ist unser
          berechtigtes Interesse, Erfahrungen mit unserer Arbeit sichtbar zu machen (Art. 6 Abs. 1 lit. f DSGVO). Möchten
          Sie hier nicht erscheinen, genügt eine Nachricht an{' '}
          <a href={`mailto:${kontakt.email}`}>{kontakt.email}</a>. Löschen Sie Ihre Bewertung bei Google, entfällt sie mit
          einer der nächsten Aktualisierungen auch hier.
        </p>
      </>
    ),
  },
  {
    id: 'soziale-netzwerke',
    titel: 'Instagram und unser YouTube-Kanal',
    inhalt: (
      <>
        <p>
          Die Vorschaubilder unserer Instagram-Beiträge laden wir beim Erstellen der Website herunter und liefern sie vom
          eigenen Webspace aus. Beim Besuch dieser Website werden keine Daten an Meta übertragen. Wir verwenden weder das
          Meta-Pixel noch „Gefällt mir“- oder Teilen-Schaltflächen von Meta.
        </p>
        <p>
          Erst wenn Sie einen Beitrag oder unser Profil anklicken, öffnet sich Instagram. Anbieter ist die Meta Platforms
          Ireland Limited, Merrion Road, Dublin 4, D04 X2K5, Irland. Unseren YouTube-Kanal stellt die Google Ireland
          Limited bereit. Beide Anbieter verarbeiten die Daten der Besucherinnen und Besucher zu eigenen Zwecken, auch für
          Werbung und auch in den USA.
        </p>
        <p>
          Auf unseren Profilen verarbeiten wir die Daten, die Sie uns dort mitteilen, etwa Kommentare und Nachrichten, um
          Ihnen zu antworten (Art. 6 Abs. 1 lit. f DSGVO). Meta und Google stellen uns außerdem zusammengefasste
          Statistiken bereit, in denen wir einzelne Personen nicht erkennen. Soweit wir für die Erhebung dieser Statistiken
          gemeinsam mit dem Anbieter verantwortlich sind (Art. 26 DSGVO), wenden Sie sich mit Ihren Rechten am besten
          direkt an den Anbieter, weil nur er Zugriff auf die Daten hat. Sie können sich aber auch an uns wenden.
        </p>
        <p>
          Bitte senden Sie uns über Instagram keine Gesundheitsdaten. Mehr dazu in der{' '}
          <Extern href="https://privacycenter.instagram.com/policy">Datenschutzrichtlinie von Meta</Extern> und in der{' '}
          <GoogleDatenschutz />.
        </p>
      </>
    ),
  },
  {
    id: 'links',
    titel: 'Geburtsanmeldung und andere externe Links',
    inhalt: (
      <>
        <p>
          Die Online-Geburtsanmeldung führt zum{' '}
          <Extern href={links.geburtsanmeldung}>Patientenportal der GFO Kliniken</Extern>. Für die Daten, die Sie dort
          eingeben, ist der Betreiber des Portals verantwortlich. Es gilt dessen Datenschutzerklärung.
        </p>
        <p>
          Auch bei anderen Links, zum Beispiel zur Routenplanung mit Google Maps oder zu anderen Hebammenangeboten, werden
          Daten wie Ihre IP-Adresse erst übertragen, wenn Sie den Link anklicken.
        </p>
      </>
    ),
  },
  {
    id: 'pflege',
    titel: 'So pflegen wir die Inhalte',
    inhalt: (
      <p>
        Texte und Bilder für Team, Neuigkeiten und häufige Fragen verwalten wir in Google Sheets und Google Drive. Den
        Programmcode und die fertigen Inhalte speichern wir bei GitHub (GitHub, Inc., USA), von dort gelangen sie auf
        unseren Webspace. Beides geschieht unabhängig von Ihrem Besuch. Daten der Besucherinnen und Besucher dieser Website
        werden dabei weder an Google noch an GitHub übermittelt.
      </p>
    ),
  },
  {
    id: 'speicher',
    titel: 'Cookies und Speicher in Ihrem Browser',
    inhalt: (
      <>
        <p>Diese Website selbst speichert nur Ihre eigenen Entscheidungen (§ 25 Abs. 2 Nr. 2 TDDDG):</p>
        <ul className="list-disc space-y-2 ps-5">
          <li>
            <strong>hebammen-einwilligung</strong> (lokaler Speicher): merkt sich, ob Sie im Cookie-Banner akzeptiert oder
            abgelehnt haben. Bleibt, bis Sie die Websitedaten in Ihrem Browser löschen.
          </li>
        </ul>
        <p>
          Zur Abwehr von Angriffen kann Cloudflare technisch notwendige Cookies setzen (ebenfalls § 25 Abs. 2 Nr. 2 TDDDG):
        </p>
        <ul className="list-disc space-y-2 ps-5">
          <li>
            <strong>__cf_bm</strong>: unterscheidet Menschen von automatisierten Zugriffen, läuft 30 Minuten nach der
            letzten Aktivität ab.
          </li>
          <li>
            <strong>cf_clearance</strong>: merkt sich, dass eine Sicherheitsprüfung bestanden wurde.
          </li>
        </ul>
        <p>
          Andere Cookies und Speicherwerte können nur Google Maps und YouTube setzen, und nur nach Ihrer Einwilligung.
          Google beschreibt sie auf der Seite{' '}
          <Extern href="https://policies.google.com/technologies/cookies?hl=de">So verwendet Google Cookies</Extern>.
        </p>
      </>
    ),
  },
  {
    id: 'rechte',
    titel: 'Ihre Rechte',
    inhalt: (
      <>
        <p>Sie haben uns gegenüber das Recht auf</p>
        <ul className="list-disc space-y-1 ps-5">
          <li>Auskunft über Ihre Daten (Art. 15 DSGVO),</li>
          <li>Berichtigung unrichtiger Daten (Art. 16 DSGVO),</li>
          <li>Löschung (Art. 17 DSGVO),</li>
          <li>Einschränkung der Verarbeitung (Art. 18 DSGVO),</li>
          <li>Datenübertragbarkeit (Art. 20 DSGVO),</li>
          <li>Widerruf einer Einwilligung mit Wirkung für die Zukunft (Art. 7 Abs. 3 DSGVO).</li>
        </ul>
        <p>
          Eine Nachricht an <a href={`mailto:${kontakt.email}`}>{kontakt.email}</a> genügt. Sie sind nicht verpflichtet,
          uns Daten bereitzustellen. Ohne die nötigen Angaben können wir eine Anfrage oder Bewerbung aber möglicherweise
          nicht bearbeiten. Eine automatisierte Entscheidungsfindung einschließlich Profiling (Art. 22 DSGVO) findet nicht
          statt.
        </p>
        <p>
          Sie können sich außerdem bei einer Datenschutz-Aufsichtsbehörde beschweren (Art. 77 DSGVO). Für uns zuständig ist
          die Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen, Postfach 20 04 44, 40102
          Düsseldorf, <Extern href="https://www.ldi.nrw.de">www.ldi.nrw.de</Extern>.
        </p>
      </>
    ),
  },
  {
    id: 'widerspruch',
    titel: 'Ihr Widerspruchsrecht (Art. 21 DSGVO)',
    inhalt: (
      <p className="rounded-2xl bg-brand-soft p-5 font-semibold text-gray-900">
        Soweit wir Ihre Daten auf Grundlage eines berechtigten Interesses verarbeiten (Art. 6 Abs. 1 lit. f DSGVO), können
        Sie aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit widersprechen. Wir verarbeiten Ihre
        Daten dann nicht mehr, es sei denn, wir können zwingende schutzwürdige Gründe nachweisen, die Ihre Interessen,
        Rechte und Freiheiten überwiegen, oder die Verarbeitung dient der Geltendmachung, Ausübung oder Verteidigung von
        Rechtsansprüchen.
      </p>
    ),
  },
  {
    id: 'aenderungen',
    titel: 'Änderungen dieser Erklärung',
    inhalt: (
      <p>
        Wir passen diese Erklärung an, wenn sich die Website oder die Rechtslage ändert. Es gilt die hier veröffentlichte
        Fassung.
      </p>
    ),
  },
];

export default function DatenschutzSeite() {
  return (
    <Rechtsseite titel="Datenschutzerklärung" stand="Stand: Dezember 2026">
      <nav aria-label="Inhalt" className="border-b border-gray-100 pb-6">
        <ol className="list-decimal ps-6 text-gray-700 sm:columns-2 sm:gap-10">
          {ABSCHNITTE.map((a) => (
            <li key={a.id} className="break-inside-avoid py-1.5">
              <a href={`#${a.id}`} className="text-brand underline-offset-2 hover:underline">{a.titel}</a>
            </li>
          ))}
        </ol>
      </nav>
      {ABSCHNITTE.map((a, i) => (
        <Abschnitt key={a.id} id={a.id} titel={`${i + 1}. ${a.titel}`}>{a.inhalt}</Abschnitt>
      ))}
    </Rechtsseite>
  );
}
