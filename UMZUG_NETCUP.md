# Umzug von Wix zu Netcup (24.12.2026)

## Stand 19.12.2026 (geht bei Widerspruch den Abschnitten unten vor)

- Am 24.12. **nur** die Website umstellen, und zwar in der Wix-DNS-Verwaltung: A-Einträge (`@`) auf `159.195.152.71`, `www` auf denselben Server. Nameserver, MX und SPF bleiben, die E-Mail läuft weiter über IONOS.
- Netcup erlaubt für externe Domains keine eigenen Nameserver. Die Domain ist bei IONOS registriert, als Inklusiv-Domain des Mailvertrags: **IONOS erst kündigen, wenn Domain und Mail umgezogen sind.**
- Externe Domain ist bei Netcup bestätigt und dem Webhosting zugewiesen, der Prüf-TXT steht bei Wix. Er muss bei jedem DNS-Umzug mit.
- Externe Domain bei Netcup **nie löschen**: Webspace und Postfächer gehen mit verloren. Vor dem Domain-Umzug beim Netcup-Support klären, wie aus der externen eine eigene Domain wird.
- Mail-Dienst der Domain bei Netcup steht auf „Für eingehende E-Mails deaktiviert“ und bleibt so bis zur MX-Umstellung, sonst könnten Mails von anderen Netcup-Kunden im neuen statt im IONOS-Postfach landen.
- **Zertifikate** (Let's Encrypt, seit 26.12.2026 per HTTP-Methode, verlängern sich selbst): Hauptdomain mit `www` und `dienstplan`. Bei erneutem Ausstellen immer **HTTP** wählen, nie DNS. `.github/workflows/zertifikat.yml` prüft alle täglich und meldet sich 20 Tage vor Ablauf.
- **Dienstplan-App** (eigenes Projekt `hebammen-dienstplan`) läuft auf `dienstplan.` im selben Webhosting. Beim DNS-Umzug mitnehmen: A `dienstplan` → `159.195.152.71` und TXT `dienstplan` → `v=spf1 include:_spf.webhosting.systems ~all`. **Wix erst kündigen, wenn das DNS umgezogen ist.**
- **Domain erst nach der Mail umziehen:** Sie hängt am IONOS-Mailvertrag, ein früherer Umzug kann die IONOS-Postfächer stören.
- Mailserver: `mx9849.netcup.net` (IMAP 993, SMTP 465, beide SSL). Alte Mails kopieren: https://mailsync.netcup.net/
- **Automatik:** Jeder Push auf `master`, jede Sheet-Änderung und der tägliche Lauf bauen die Seite und legen sie in den Branch `netcup` (`.github/workflows/deploy.yml`). Netcup ist im Web-Panel unter „Git“ damit verbunden und spielt sie automatisch ein (Webhook in den GitHub-Einstellungen). Notfalls von Hand: `npm run build:live`, dann `bash scripts/deploy-netcup.sh`.
- Alte Wix-Seite und DNS-Stand liegen lokal unter `../sicherungen/hebammen-wix-alt/`. Die Mail-Hilfe für das Team liegt in `mail-umzug/`.

## Vorher

1. **DNS bei Wix abschreiben.** Die Nameserver liegen bei Wix (`ns0/ns1.wixdns.net`), die E-Mail bei IONOS. Alle Einträge aus der Wix-DNS-Verwaltung notieren, auch DKIM und Autodiscover.
2. **E-Mail bei Netcup eintragen**, bevor die Nameserver umgestellt werden:

   | Typ | Name | Wert |
   |---|---|---|
   | MX | @ | `mx00.ionos.de` (Priorität wie bei Wix) |
   | MX | @ | `mx01.ionos.de` (Priorität wie bei Wix) |
   | TXT | @ | `v=spf1 include:_spf-eu.ionos.com ~all` |

   Dazu DKIM, Autodiscover und `_dmarc`. Der heutige `_dmarc`-Eintrag zeigt auf Wix und braucht bei Netcup einen eigenen Wert, zum Beispiel `v=DMARC1; p=none`.
3. **Auftragsverarbeitungsvertrag** mit Netcup gegenzeichnen und ablegen. Die Datenschutzerklärung nennt Netcup bereits.
4. **Search Console:** `gsc-agent@seo-automation-6398.iam.gserviceaccount.com` als Inhaber eintragen (Einstellungen > Nutzer und Berechtigungen).

## Am Umzugstag

1. `npm run build:live`.
2. Den **Inhalt** von `out/` in das Webverzeichnis der Domain laden. Im FTP-Programm versteckte Dateien einblenden: **`.htaccess` muss mit**, sonst fehlen alle Weiterleitungen.
3. DNS bei Netcup umstellen (kein Cloudflare), dann im Netcup-Panel das Let's-Encrypt-Zertifikat für die Adresse mit und ohne `www` anlegen. Erst danach ist die Seite erreichbar, denn die `.htaccess` leitet immer auf `https` um.
4. Prüfen:
   - `http://hebammen-marienhospital-bonn.de` landet auf `https://www.…`
   - `/film`, `/über-uns`, `/während-der-geburt` und `/betreuung` leiten weiter
   - eine Testmail an info@ kommt an
   - Meldet der Browser „zu viele Weiterleitungen“, den Block „Nur eine Adresse“ in der `.htaccess` prüfen.
5. Vercel und GitHub Pages abschalten. Wix erst kündigen, wenn Seite **und** E-Mail laufen.

## E-Mail und Domain zu Netcup

Reihenfolge: erst Website, dann E-Mail, zuletzt die Domain selbst. So ist nie alles gleichzeitig in Bewegung.

1. Alle Postfächer und Weiterleitungen bei Netcup anlegen (info@, bewerbung@ und alle weiteren aus dem IONOS-Konto).
2. Alte E-Mails per IMAP von IONOS zu Netcup kopieren.
3. MX, SPF, DKIM und Autodiscover auf die Werte aus dem Netcup-Panel ändern. Den SPF-Eintrag ersetzen, nicht einen zweiten anlegen.
4. Testmails in beide Richtungen schicken. Die IONOS-Postfächer noch etwa zwei Wochen behalten und dort auf Nachzügler prüfen.
5. Domain umziehen: Beim jetzigen Verwalter den AuthInfo-Code anfordern und bei Netcup eingeben. Danach die DNS-Einträge bei Netcup anlegen.
6. Wix und IONOS erst kündigen, wenn Website, E-Mail und Domain bei Netcup laufen.

## Danach

- Sobald die E-Mail bei Netcup liegt: in `src/lib/site.ts` `emailBeiIonos` auf `false` setzen. Dann verschwindet IONOS aus der Datenschutzerklärung.
- Sitemap in der Search Console einreichen: `https://www.hebammen-marienhospital-bonn.de/sitemap.xml`
- Änderungen aus Google Sheet, Instagram und Bewertungen kommen automatisch bei Netcup an.
