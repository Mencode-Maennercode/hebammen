# Umzug von Wix zu Netcup (24.12.2026)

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

1. `npm run build`, danach `npm run seo:check`.
2. Den **Inhalt** von `out/` in das Webverzeichnis der Domain laden. Im FTP-Programm versteckte Dateien einblenden: **`.htaccess` muss mit**, sonst fehlen alle Weiterleitungen.
3. DNS umstellen (siehe „Cloudflare“), dann im Netcup-Panel das Let's-Encrypt-Zertifikat für die Adresse mit und ohne `www` anlegen. Erst danach ist die Seite erreichbar, denn die `.htaccess` leitet immer auf `https` um.
4. Prüfen:
   - `http://hebammen-marienhospital-bonn.de` landet auf `https://www.…`
   - `/film`, `/über-uns`, `/während-der-geburt` und `/betreuung` leiten weiter
   - eine Testmail an info@ kommt an
   - Meldet der Browser „zu viele Weiterleitungen“, den Block „Nur eine Adresse“ in der `.htaccess` prüfen.
5. Vercel und GitHub Pages abschalten. Wix erst kündigen, wenn Seite **und** E-Mail laufen.

## Cloudflare

Die Datenschutzerklärung nennt Cloudflare bereits. Geht die Seite ohne Cloudflare live, den Abschnitt dort vorerst entfernen.

- Nameserver der Domain auf Cloudflare stellen. Die Einträge aus „Vorher“ dann dort anlegen statt bei Netcup.
- Nur die Website (`@` und `www`) über den Proxy leiten (orange Wolke). MX, Autodiscover und alle Mail-Einträge auf „Nur DNS“.
- SSL/TLS auf **Full (strict)**. Das Zertifikat bei Netcup muss vorher gültig sein.
- Ausgeschaltet lassen: Web Analytics, Zaraz, Rocket Loader, E-Mail-Verschleierung. Sie laden eigene Skripte, die in der Datenschutzerklärung nicht stehen.
- KI-Crawler nicht blockieren und keine von Cloudflare verwaltete `robots.txt`, sonst wirkt die `llms.txt` nicht.

## E-Mail und Domain zu Netcup

Reihenfolge: erst Website, dann E-Mail, zuletzt die Domain selbst. So ist nie alles gleichzeitig in Bewegung.

1. Alle Postfächer und Weiterleitungen bei Netcup anlegen (info@, bewerbung@ und alle weiteren aus dem IONOS-Konto).
2. Alte E-Mails per IMAP von IONOS zu Netcup kopieren.
3. MX, SPF, DKIM und Autodiscover auf die Werte aus dem Netcup-Panel ändern. Den SPF-Eintrag ersetzen, nicht einen zweiten anlegen.
4. Testmails in beide Richtungen schicken. Die IONOS-Postfächer noch etwa zwei Wochen behalten und dort auf Nachzügler prüfen.
5. Domain umziehen: Beim jetzigen Verwalter den AuthInfo-Code anfordern und bei Netcup eingeben. Vorher prüfen, dass die Nameserver danach weiter auf Cloudflare zeigen.
6. Wix und IONOS erst kündigen, wenn Website, E-Mail und Domain bei Netcup laufen.

## Danach

- Sobald die E-Mail bei Netcup liegt: in `src/lib/site.ts` `emailBeiIonos` auf `false` setzen. Dann verschwindet IONOS aus der Datenschutzerklärung.
- Sitemap in der Search Console einreichen: `https://www.hebammen-marienhospital-bonn.de/sitemap.xml`
- Änderungen aus Google Sheet, Instagram und Bewertungen erscheinen erst nach einem neuen Build und Hochladen.
