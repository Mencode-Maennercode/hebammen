#!/usr/bin/env bash
# Nur fuer den Notfall. Im Alltag holt Netcup den Branch "netcup" selbst (Web-Panel, Git).
# Laedt den fertigen Ordner out/ per SSH in das Webverzeichnis bei Netcup.
# Aufruf: bash scripts/deploy-netcup.sh [Pfad zum SSH-Schluessel]
# Erst kommen alle neuen Dateien an, dann werden sie eingespielt (Bilder und Skripte vor den
# Seiten), zuletzt verschwinden alte Dateien. So ist die Seite waehrenddessen immer vollstaendig.
set -euo pipefail

KEY="${1:-$HOME/.ssh/netcup_hebammen}"
ZIEL="hosting260657@a9847.netcup.net"
DOMAIN="hebammen-marienhospital-bonn.de"

for f in index.html .htaccess impressum/index.html datenschutz/index.html _next; do
  [ -e "out/$f" ] || { echo "Abbruch: out/$f fehlt"; exit 1; }
done
if grep -qP 'data-hinweis="[^"]*" data-art="[^"]*"(?! data-live)' out/impressum/index.html out/datenschutz/index.html; then
  echo "Abbruch: Entwurfs-Markierungen im Build. Bitte npm run build:live nutzen."; exit 1
fi
if grep -q '"/hebammen/_next' out/index.html; then
  echo "Abbruch: Build ist fuer GitHub Pages (basePath /hebammen)."; exit 1
fi

tar -C out -czf - . | ssh -i "$KEY" -o IdentitiesOnly=yes -o BatchMode=yes -o StrictHostKeyChecking=yes "$ZIEL" '
set -eu
cd "/'"$DOMAIN"'"
rm -rf _neu && mkdir _neu
tar -C _neu -xzf -
[ -s _neu/index.html ] && [ -s _neu/.htaccess ]
(cd _neu && find . -type f | sort) > _neu.liste
[ "$(wc -l < _neu.liste)" -gt 100 ]
kopiere() { tar -C _neu -cf - -T - | tar -C httpdocs -xf - --no-same-permissions; }
grep -vE "\.(html|txt|xml)$|/\.htaccess$" _neu.liste | kopiere
grep -E "\.(html|txt|xml)$|/\.htaccess$" _neu.liste | kopiere
# Zertifikatspruefung, Mail-Hilfe und Skripte der letzten 7 Tage (offene Browserfenster) bleiben
(cd httpdocs && find . -type f ! -path "./.well-known/*" ! -path "./mail/*" ! \( -path "./_next/*" -mtime -7 \) | sort) > _ist.liste
{ grep -vxFf _neu.liste _ist.liste || true; } | while IFS= read -r f; do rm -f "httpdocs/$f"; done
find httpdocs -mindepth 1 -type d -empty -delete
echo "Eingespielt: $(wc -l < _neu.liste) Dateien"
rm -rf _neu _neu.liste _ist.liste
'
