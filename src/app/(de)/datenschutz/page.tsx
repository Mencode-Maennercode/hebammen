import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Abschnitt, Rechtsseite } from '@/components/Rechtsseite';
import { CookieEinstellungen } from '@/components/Einwilligung';
import { ENTWURF, Gelb, Neu, Weg } from '@/components/Entwurf';
import { EntwurfFenster } from '@/components/EntwurfFenster';
import { BASE_PATH, kontakt, links } from '@/lib/site';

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
        <Weg hinweis="Gestrichen: Die bisherige Seite sprach von Analyseprogrammen und einem Kontaktformular. Beides gibt es auf der neuen Seite nicht. Wix wertete laut alter Erklärung das Nutzerverhalten aus." block>
          <strong>Analyse-Tools und Tools von Drittanbietern:</strong> Beim Besuch dieser Website kann Ihr Surf-Verhalten statistisch ausgewertet werden. Das geschieht vor allem mit sogenannten Analyseprogrammen.
        </Weg>
        <Neu hinweis="Neu: Kurzfassung der Seite. Die bisherige Seite hatte allgemeine Hinweise („Wie erfassen wir Ihre Daten?“ mit Kontaktformular). Hier steht, was auf dieser Seite tatsächlich passiert." block>
        <ul className="list-disc space-y-2 ps-5">
          <li>
            Wir werten Ihren Besuch nicht aus und setzen keine Cookies für Statistik oder Werbung.
          </li>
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
          unser Profil bei Instagram. Sie gilt nicht für das Patientenportal der GFO Kliniken, das wir nur verlinken. Dort
          gilt die Datenschutzerklärung des Portals.{' '}
          <Gelb platzhalter hinweis="Frage: Informieren Sie Patientinnen bei der Behandlung selbst (Kreißsaal, Ambulanz, Vorsorge) gesondert über den Datenschutz, etwa über die Klinik oder einen Aufnahmebogen? Das läge außerhalb dieser Website, sollte aber irgendwo geregelt sein (Art. 13 DSGVO).">[Hinweis, wo Patientinnen die Datenschutzinformation zur Behandlung selbst erhalten]</Gelb>
        </p>
        </Neu>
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
          <Weg hinweis="Stand auf der bisherigen Seite: „Hebammen am Marienhospital Bonn - Sanne, Wald & Partnerinnen“. Ersetzt durch den Namen der Partnerschaft wie im Impressum.">Hebammen am Marienhospital Bonn - Sanne, Wald & Partnerinnen</Weg>{' '}
          <Neu hinweis="Neu: Name der Partnerschaft wie im Impressum, damit beide Seiten übereinstimmen.">{kontakt.rechtsform}</Neu>
          <br />
          {kontakt.strasse}
          <br />
          {kontakt.plz} {kontakt.ort}
          <br />
          Telefon:{' '}
          <Weg hinweis="Stand auf der bisherigen Seite: Kreißsaal-Durchwahl. Sie soll nicht weiter verbreitet werden.">0228 / 505 2205</Weg>{' '}
          <Gelb hinweis="Frage: Hier steht 0228 505 2201 (Sprechstunde), im Impressum 505 2205 (Kreißsaal). Welche Nummer soll in beiden stehen? Beide Seiten sollten dieselbe nennen.">
            <a href={`tel:${kontakt.termine.tel}`}>{kontakt.termine.anzeige}</a>
          </Gelb>
          <br />
          E-Mail: <a href={`mailto:${kontakt.email}`}>{kontakt.email}</a>
        </p>
        <Neu hinweis="Neu: Art. 13 Abs. 1 lit. a DSGVO verlangt Angaben zum Vertreter der Verantwortlichen. Die bisherige Seite nannte ihn nicht." block>
          Vertreten wird die Partnerschaft durch die Partnerinnen (Angaben im{' '}
          <a href={`${BASE_PATH}/impressum/`}>Impressum</a>).
        </Neu>
        <Gelb platzhalter hinweis="Frage: Muss eine Datenschutzbeauftragte benannt werden? (Auf der bisherigen Seite stand keine.) Mehr als 20 Personen und Gesundheitsdaten (§ 38 BDSG, Art. 37 DSGVO) sprechen dafür. Wenn ja: Wer (Interessenkonflikt Art. 38 Abs. 6 DSGVO bei einer Partnerin)? Wenn nein: Satz 'nicht benannt, weil …' ergänzen. Der Abschnitt hängt davon ab." block>
          Datenschutzbeauftragte Person: [Name und Kontaktdaten oder Hinweis, dass keine benannt werden muss]
        </Gelb>
      </>
    ),
  },
  {
    id: 'hosting',
    titel: 'Hosting und Server-Logfiles',
    inhalt: (
      <>
        <Weg hinweis="Gestrichen: Die bisherige Seite lag bei Wix (Wix.com Ltd., Israel, Server auch in den USA). Wix wertete laut alter Erklärung auch Nutzerverhalten, Besucherquellen und Regionen aus. Die Seite zieht am 24.12. zu netcup um, Wix wird abgeschaltet." block>
          <h3>WIX</h3>
          Anbieter ist die Wix.com Ltd., 40 Namal Tel Aviv St., Tel Aviv 6350671, Israel. Wenn Sie unsere Website besuchen, werden mit Hilfe von WIX das Nutzerverhalten, die Besucherquellen, die Region der Websitebesucher und die Besucherzahlen analysiert. Die Daten können auf Servern weltweit gespeichert werden, u. a. in den USA. Die Verwendung von WIX erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO.
        </Weg>
        <Neu hinweis="Neu: Die Seite zieht von Wix zu netcup (Karlsruhe). Anbieter, Logfiles, Löschfrist und Auftragsverarbeitung müssen den neuen Anbieter nennen. Die bisherige Seite hatte dazu nur den Wix-Text." block>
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
        </Neu>
      </>
    ),
  },
  {
    id: 'kontakt',
    titel: 'Kontakt per E-Mail oder Telefon',
    inhalt: (
      <>
        <p>
          Wenn Sie uns schreiben oder <Gelb hinweis="Frage: Die Nummer gehört zur Telefonanlage des St. Marien-Hospitals. Verarbeitet das Krankenhaus die Anrufe (Anrufliste, Weiterleitung) oder nur wir? Falls das Krankenhaus beteiligt ist, gehört ein Satz dazu.">anrufen</Gelb>, verarbeiten wir Ihre Angaben (zum Beispiel Name, Kontaktdaten, Anliegen),
          um Ihre Anfrage zu beantworten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, wenn es um eine Behandlung oder
          deren Vorbereitung geht. In allen anderen Fällen ist es unser berechtigtes Interesse an der Beantwortung
          (Art. 6 Abs. 1 lit. f DSGVO).
        </p>
        <Neu hinweis="Neu: Die bisherige Seite sagte nichts zu Gesundheitsdaten, obwohl Schwangere ihre Anliegen mitteilen. Art. 9 DSGVO verlangt eine eigene Rechtsgrundlage." block>
        <p>
          Teilen Sie uns Gesundheitsdaten mit, zum Beispiel zu Ihrer Schwangerschaft, verarbeiten wir diese auf Grundlage
          von Art. 9 Abs. 2 lit. h und Abs. 3 DSGVO in Verbindung mit § 22 Abs. 1 Nr. 1 lit. b BDSG. Wir unterliegen der
          beruflichen Schweigepflicht (§ 203 StGB).
        </p>
        <p>
          <strong>Bitte beachten Sie:</strong> E-Mails sind in der Regel nicht Ende-zu-Ende-verschlüsselt. Senden Sie uns
          deshalb keine Befunde oder ausführlichen medizinischen Angaben per E-Mail, sondern rufen Sie uns an.
        </p>
        </Neu>
        <Weg hinweis="Gestrichen: Allgemeiner Satz der bisherigen Seite („bis Sie uns zur Löschung auffordern …“). Ersetzt durch die konkrete Löschregel darunter (Art. 13 Abs. 2 lit. a DSGVO verlangt die Speicherdauer)." block>
          Die von Ihnen an uns per Kontaktanfragen übersandten Daten verbleiben bei uns, bis Sie uns zur Löschung auffordern, Ihre Einwilligung zur Speicherung widerrufen oder der Zweck für die Datenspeicherung entfällt.
        </Weg>
        <Neu hinweis="Neu: Konkrete Löschregel statt des allgemeinen Satzes, mit der gesetzlichen Aufbewahrung für Behandlungsakten (§ 630f BGB)." block>
          Wir löschen Ihre Anfrage, sobald sie erledigt ist und keine gesetzliche Aufbewahrungspflicht besteht. Wird eine
          Nachricht Teil der Behandlungsakte, bewahren wir sie zehn Jahre nach Abschluss der Behandlung auf (§ 630f
          Abs. 3 BGB).
        </Neu>
        <Weg hinweis="Gestrichen: Die bisherige Seite hatte einen Abschnitt „Kontaktformular“. Das Formular gibt es nicht mehr, Anfragen laufen nur per E-Mail und Telefon." block>
          <strong>Kontaktformular:</strong> Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus dem Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert.
        </Weg>
      </>
    ),
  },
  {
    id: 'bewerbung',
    titel: 'Bewerbungen',
    inhalt: (
      <>
        <Neu hinweis="Neu: Die bisherige Seite hatte nichts zu Bewerbungen, obwohl es eine Bewerbungsseite mit eigener E-Mail-Adresse gibt (Art. 13 DSGVO, § 26 BDSG)." block>
        <p>
          Wenn Sie sich per E-Mail bei uns bewerben, verarbeiten wir die Daten aus Ihrer Bewerbung (zum Beispiel
          Kontaktdaten, Lebenslauf, Zeugnisse, Berufsurkunde), um über eine Zusammenarbeit zu entscheiden.
          Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, bei einem Beschäftigungsverhältnis zusätzlich § 26 BDSG.
        </p>
        <p>
          Zugriff haben nur die Personen in unserem Team, die am Auswahlverfahren beteiligt sind. <Gelb hinweis="Frage: Sind sechs Monate die Frist, die Sie wirklich wollen? Sie ist unser Vorschlag und muss zur Praxis passen. Und: Bewerben sich Hebammen auch auf anderem Weg (Post, Portal)? Dann auch dort nennen.">Kommt keine
          Zusammenarbeit zustande, löschen wir Ihre Unterlagen spätestens sechs Monate nach der Absage.</Gelb> Bis dahin brauchen
          wir sie, um uns gegen mögliche Ansprüche verteidigen zu können (berechtigtes Interesse, Art. 6 Abs. 1 lit. f
          DSGVO). Länger bewahren wir sie nur mit Ihrer Einwilligung auf.
        </p>
        </Neu>
      </>
    ),
  },
  {
    id: 'google-maps',
    titel: 'Google Maps (nur mit Einwilligung)',
    inhalt: (
      <>
        <Weg hinweis="Gestrichen: Auf der bisherigen Seite wurde Google Maps ohne Nachfrage geladen und auf das berechtigte Interesse gestützt. Jetzt lädt die Karte erst nach Zustimmung, Rechtsgrundlage ist die Einwilligung." block>
          Zur Nutzung der Funktionen von Google Maps ist es notwendig, Ihre IP-Adresse zu speichern. Die Nutzung von Google Maps erfolgt im Interesse einer ansprechenden Darstellung unserer Online-Angebote und an einer leichten Auffindbarkeit der von uns auf der Website angegebenen Orte. Dies stellt ein berechtigtes Interesse im Sinne von Art. 6 Abs. 1 lit. f DSGVO dar.
        </Weg>
        <Neu hinweis="Geändert: Die Karte lädt jetzt erst nach Zustimmung (bisher sofort). Der Text nennt deshalb Einwilligung statt berechtigtes Interesse, genau welche Daten Google erhält und wie man widerruft." block>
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
        </Neu>
      </>
    ),
  },
  {
    id: 'youtube',
    titel: 'YouTube (nur mit Einwilligung)',
    inhalt: (
      <>
        <Neu hinweis="Neu: Der Film „Einblicke in den Kreißsaal“ liegt bei YouTube. Die bisherige Seite nannte das nicht. Jetzt lädt er erst nach Zustimmung, im erweiterten Datenschutzmodus." block>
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
        </Neu>
      </>
    ),
  },
  {
    id: 'einwilligung',
    titel: 'Einwilligung, Widerruf und Daten in den USA',
    inhalt: (
      <>
        <Neu hinweis="Neu: Cookie-Banner mit Widerruf und Hinweis zur Übermittlung in die USA (EU-US Data Privacy Framework). Die bisherige Seite sagte nur „Einwilligung ist jederzeit widerrufbar“, ohne zu erklären wie." block>
        <p>
          Ihre Einwilligung ist freiwillig. Mit „Akzeptieren“ stimmen Sie Google Maps und YouTube gemeinsam zu. Möchten Sie nur einen Inhalt laden, klicken Sie direkt auf „Karte laden“ oder „Film abspielen“. <Gelb hinweis="Frage: Genügt es, dass 'Akzeptieren' beide Dienste zugleich freigibt und man einzeln nur per Klick auf den Inhalt wählen kann? Oder braucht es zwei getrennte Schalter im Banner? Bitte rechtlich prüfen lassen.">Ohne sie bleiben nur Karte und Film ausgeblendet,</Gelb> alles andere können Sie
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
        </Neu>
      </>
    ),
  },
  {
    id: 'bewertungen',
    titel: 'Google-Bewertungen auf unserer Startseite',
    inhalt: (
      <>
        <Neu hinweis="Neu: Google-Bewertungen stehen auf der Startseite. Die bisherige Seite zeigte keine. Wer bewertet hat, muss erfahren, was wir mit dem Namen und Text machen (Art. 13/14 DSGVO)." block>
        <p>
          Auf der Startseite zeigen wir eine Auswahl öffentlicher Bewertungen aus unserem Google-Eintrag. Wir rufen sie
          beim Erstellen der Website über eine Schnittstelle von Google ab und liefern sie vom eigenen Webspace aus. Bei
          Ihrem Besuch entsteht deshalb keine Verbindung zu Google.
        </p>
        <p>
          <strong>Wenn Sie uns bei Google bewertet haben,</strong> verarbeiten wir dabei den von Ihnen gewählten
          Anzeigenamen, die Sternezahl, den Text und das ungefähre Alter der Bewertung. <Gelb hinweis="Frage: Trägt das berechtigte Interesse, wenn der Text Angaben zur Geburt enthält (Gesundheitsdaten, Art. 9)? Greift Art. 9 Abs. 2 lit. e (offensichtlich öffentlich gemacht)? Außerdem: Erlauben die Nutzungsbedingungen der Google-Schnittstelle das Speichern der Bewertungen, und braucht es den Hinweis nach § 5b Abs. 3 UWG? Bitte rechtlich prüfen lassen.">Rechtsgrundlage ist unser
          berechtigtes Interesse, Erfahrungen mit unserer Arbeit sichtbar zu machen (Art. 6 Abs. 1 lit. f DSGVO).</Gelb> Möchten
          Sie hier nicht erscheinen, genügt eine Nachricht an{' '}
          <a href={`mailto:${kontakt.email}`}>{kontakt.email}</a>. Löschen Sie Ihre Bewertung bei Google, entfällt sie mit
          einer der nächsten Aktualisierungen auch hier.
        </p>
        </Neu>
      </>
    ),
  },
  {
    id: 'soziale-netzwerke',
    titel: 'Instagram',
    inhalt: (
      <>
        <Neu hinweis="Neu: Auf der Startseite stehen Instagram-Beiträge. Die bisherige Seite nannte Instagram nicht. Hier steht, dass die Bilder bei uns liegen und erst beim Klick Daten an Meta gehen." block>
        <p>
          Die Vorschaubilder unserer Instagram-Beiträge laden wir beim Erstellen der Website herunter und liefern sie vom
          eigenen Webspace aus. Beim Besuch dieser Website werden keine Daten an Meta übertragen. Wir verwenden weder das
          Meta-Pixel noch „Gefällt mir“- oder Teilen-Schaltflächen von Meta.
        </p>
        <p>
          Erst wenn Sie einen Beitrag oder unser Profil anklicken, öffnet sich Instagram. Anbieter ist die Meta Platforms
          Ireland Limited, Merrion Road, Dublin 4, D04 X2K5, Irland. Meta verarbeitet die Daten der Besucherinnen und Besucher zu eigenen Zwecken, auch für
          Werbung und auch in den USA.
        </p>
        <p>
          Auf unserem Profil verarbeiten wir die Daten, die Sie uns dort mitteilen, etwa Kommentare und Nachrichten, um
          Ihnen zu antworten (Art. 6 Abs. 1 lit. f DSGVO). Meta stellt uns außerdem zusammengefasste
          Statistiken bereit, in denen wir einzelne Personen nicht erkennen. Soweit wir für die Erhebung dieser Statistiken
          gemeinsam mit dem Anbieter verantwortlich sind (Art. 26 DSGVO), wenden Sie sich mit Ihren Rechten am besten
          direkt an den Anbieter, weil nur er Zugriff auf die Daten hat. Sie können sich aber auch an uns wenden.
        </p>
        <p>
          Bitte senden Sie uns über Instagram keine Gesundheitsdaten. Mehr dazu in der{' '}
          <Extern href="https://privacycenter.instagram.com/policy">Datenschutzrichtlinie von Meta</Extern>.
        </p>
        </Neu>
      </>
    ),
  },
  {
    id: 'links',
    titel: 'Geburtsanmeldung und andere externe Links',
    inhalt: (
      <>
        <Neu hinweis="Neu: Die Geburtsanmeldung führt auf das Portal der GFO Kliniken. Klargestellt wird, dass dort nicht wir, sondern der Betreiber verantwortlich ist." block>
        <p>
          Die Online-Geburtsanmeldung führt zum{' '}
          <Extern href={links.geburtsanmeldung}>Patientenportal der GFO Kliniken</Extern>. Für die Daten, die Sie dort
          eingeben, ist der Betreiber des Portals verantwortlich. Es gilt dessen Datenschutzerklärung.
        </p>
        <p>
          Auch bei anderen Links, zum Beispiel zur Routenplanung mit Google Maps oder zu anderen Hebammenangeboten, werden
          Daten wie Ihre IP-Adresse erst übertragen, wenn Sie den Link anklicken.
        </p>
        </Neu>
      </>
    ),
  },
  {
    id: 'pflege',
    titel: 'Unser Team auf der Website',
    inhalt: (
      <>
        <Neu hinweis="Neu: Die Seite zeigt Namen, Fotos und Vorstellungen von 27 Hebammen, und das GitHub-Verzeichnis (Mencode-Maennercode/hebammen) ist öffentlich, auch frühere Fassungen. Die bisherige Seite sagte dazu nichts. Es braucht Information und Rechtsgrundlage (Art. 13 DSGVO, § 26 Abs. 2 BDSG). Schriftliche Einwilligungen der Abgebildeten liegen bisher nicht vor." block>
          <strong>Unser Team:</strong> Auf der Website zeigen wir Namen, Fotos und Vorstellungen unserer Hebammen. Grundlage
          ist deren freiwillige Einwilligung (Art. 6 Abs. 1 lit. a DSGVO, § 26 Abs. 2 BDSG). Sie kann jederzeit mit Wirkung
          für die Zukunft widerrufen werden. Die fertigen Inhalte liegen in einem öffentlich einsehbaren Verzeichnis bei
          GitHub (GitHub, Inc., USA).
        </Neu>
      </>
    ),
  },
  {
    id: 'speicher',
    titel: 'Cookies und Speicher in Ihrem Browser',
    inhalt: (
      <>
        <Weg hinweis="Gestrichen: Allgemeiner Cookie-Text der bisherigen Seite (Session-/permanente Cookies, Warenkorbfunktion u. ä.). Auf dieser Website gibt es keinen Warenkorb und keine Analyse. Jetzt steht konkret, was gespeichert wird." block>
          Unsere Internetseiten verwenden so genannte „Cookies“. Cookies sind kleine Datenpakete und richten auf Ihrem Endgerät keinen Schaden an. Sie werden entweder vorübergehend für die Dauer einer Sitzung (Session-Cookies) oder dauerhaft (permanente Cookies) auf Ihrem Endgerät gespeichert. Zahlreiche Cookies sind technisch notwendig, da bestimmte Webseitenfunktionen ohne diese nicht funktionieren würden (z. B. die Warenkorbfunktion oder die Anzeige von Videos).
        </Weg>
        <Neu hinweis="Neu: Konkrete Angabe, welcher Eintrag im Browser gespeichert wird (nur die Cookie-Auswahl). Die bisherige Seite hatte nur den allgemeinen Cookie-Text. Gilt als technisch notwendig (§ 25 Abs. 2 Nr. 2 TDDDG)." block>
        <p>Diese Website selbst speichert nur Ihre Entscheidung im Cookie-Banner (§ 25 Abs. 2 Nr. 2 TDDDG):</p>
        <ul className="list-disc space-y-2 ps-5">
          <li>
            <strong>hebammen-einwilligung</strong> (lokaler Speicher): merkt sich, ob Sie im Cookie-Banner akzeptiert oder
            abgelehnt haben. Bleibt, bis Sie die Websitedaten in Ihrem Browser löschen.
          </li>
        </ul>
        <p>
          Andere Cookies und Speicherwerte können nur Google Maps und YouTube setzen, und nur nach Ihrer Einwilligung.
          Google beschreibt sie auf der Seite{' '}
          <Extern href="https://policies.google.com/technologies/cookies?hl=de">So verwendet Google Cookies</Extern>.
        </p>
        </Neu>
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
        <Neu hinweis="Neu: Hinweis, dass keine Pflicht zur Bereitstellung besteht und keine automatisierte Entscheidung stattfindet (Art. 13 Abs. 2 lit. e und f DSGVO). Die bisherige Seite hatte beides nicht." block>
        <p>
          Eine Nachricht an <a href={`mailto:${kontakt.email}`}>{kontakt.email}</a> genügt. Sie sind nicht verpflichtet,
          uns Daten bereitzustellen. Ohne die nötigen Angaben können wir eine Anfrage oder Bewerbung aber möglicherweise
          nicht bearbeiten. Eine automatisierte Entscheidungsfindung einschließlich Profiling (Art. 22 DSGVO) findet nicht
          statt.
        </p>
        </Neu>
        <Neu hinweis="Neu: Die bisherige Seite nannte die Aufsichtsbehörde nur allgemein. Jetzt steht die zuständige Stelle (Art. 13 Abs. 2 lit. d DSGVO)." block>
        <p>
          Sie können sich außerdem bei einer Datenschutz-Aufsichtsbehörde beschweren (Art. 77 DSGVO). Für uns zuständig ist
          die Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen, Postfach 20 04 44, 40102
          Düsseldorf, <Extern href="https://www.ldi.nrw.de">www.ldi.nrw.de</Extern>.
        </p>
        </Neu>
      </>
    ),
  },
  {
    id: 'widerspruch',
    titel: 'Ihr Widerspruchsrecht (Art. 21 DSGVO)',
    inhalt: (
      <>
        <p className="rounded-2xl bg-brand-soft p-5 font-semibold text-gray-900">
          Soweit wir Ihre Daten auf Grundlage eines berechtigten Interesses verarbeiten (Art. 6 Abs. 1 lit. f DSGVO), können
          Sie aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit widersprechen. Wir verarbeiten Ihre
          Daten dann nicht mehr, es sei denn, wir können zwingende schutzwürdige Gründe nachweisen, die Ihre Interessen,
          Rechte und Freiheiten überwiegen, oder die Verarbeitung dient der Geltendmachung, Ausübung oder Verteidigung von
          Rechtsansprüchen.
        </p>
        <Weg hinweis="Gestrichen: Auf dieser Website gibt es keine Direktwerbung. Der Absatz der bisherigen Seite passt nicht mehr. Der übrige Widerspruchstext bleibt in kürzerer Form." block>
          Werden Ihre personenbezogenen Daten verarbeitet, um Direktwerbung zu betreiben, so haben Sie das Recht, jederzeit Widerspruch gegen die Verarbeitung Sie betreffender personenbezogener Daten zum Zwecke derartiger Werbung einzulegen (Widerspruch nach Art. 21 Abs. 2 DSGVO).
        </Weg>
      </>
    ),
  },
  {
    id: 'aenderungen',
    titel: 'Änderungen dieser Erklärung',
    inhalt: (
      <Neu hinweis="Neu: Die bisherige Seite hatte keinen Abschnitt zu Änderungen." block>
      <p>
        Wir passen diese Erklärung an, wenn sich die Website oder die Rechtslage ändert. <Gelb hinweis="Frage: Die Website gibt es in mehreren Sprachen, diese Erklärung nur auf Deutsch. Ist eine Übersetzung nötig oder genügt der Hinweis, dass die deutsche Fassung gilt? Bitte rechtlich prüfen lassen.">Es gilt die hier veröffentlichte
        Fassung.</Gelb>
      </p>
      </Neu>
    ),
  },
];

export default function DatenschutzSeite() {
  return (
    <Rechtsseite titel="Datenschutzerklärung" stand="Stand: Dezember 2026">
      {ENTWURF && (<>
      <EntwurfFenster />
      <p className="rounded-xl bg-gray-100 p-3 text-sm text-gray-800">
        Entwurf im Vergleich zur bisher öffentlichen Seite (Wix). Maus über die Markierung für den Grund:{' '}
        <span className="rounded bg-yellow-200 px-1">Frage offen</span>{' '}
        <span className="rounded bg-green-200 px-1">neu</span>{' '}
        <span className="rounded bg-red-100 px-1 text-gray-500 line-through">entfällt</span>
      </p>
      </>)}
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
      <Weg hinweis="Gestrichen: Allgemeine Textbausteine der bisherigen Seite (Rechtsgrundlagen, Empfänger, Speicherdauer, Hinweis zur Datensicherheit). Die Angaben stehen jetzt konkret in den einzelnen Abschnitten (Rechtsgrundlage, Empfänger, Löschfrist je Vorgang)." block>
        <strong>Allgemeine Hinweise zu den Rechtsgrundlagen der Datenverarbeitung · Empfänger von personenbezogenen Daten · Speicherdauer · Datenschutz (Hinweis auf Sicherheitslücken bei E-Mail)</strong>
      </Weg>
      <Weg hinweis="Gestrichen: Quellenhinweis des Generators. Nur nötig, wenn der Text noch von dort stammt. Hier ist der Text neu geschrieben." block>
        Quelle: https://www.e-recht24.de
      </Weg>
    </Rechtsseite>
  );
}
