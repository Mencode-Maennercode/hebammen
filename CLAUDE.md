# Hebammen-Website

Statischer Next.js-Export (`out/`), ab 24.12.2026 auf Netcup unter https://www.hebammen-marienhospital-bonn.de.

## Pop-ups und Unterseiten gehören zusammen

Jedes Pop-up der Startseite hat eine gleichnamige Unterseite (z. B. `/vor-der-geburt/`). Beide zeigen **dieselbe Komponente** aus `src/components/inhalte/` (Liste `INHALTE`).

- Texte und Bilder **nur** in `src/components/inhalte/` ändern, nie in `Popups.tsx` oder `Unterseite.tsx`. Dann stimmen beide automatisch überein.
- Ändert sich der Inhalt deutlich, auch Titel und Beschreibung in `src/lib/themen.ts` anpassen.
- Neues Pop-up: Eintrag in `THEMEN`, Komponente in `INHALTE`, Ordner unter `src/app/(de)/`. Die Sprachseiten und die Sitemap entstehen von selbst.
- Die Unterseiten sind nur der Einstieg für Google und KI. Auf der Startseite gilt das Pop-up, kein Menüpunkt führt auf eine Unterseite. Von jeder Unterseite geht es zur Startseite.
- Nie automatisch umleiten und nichts nur für Suchmaschinen zeigen, das wertet Google als Täuschung.

## Regeln

- Deutsche Texte sind die Schlüssel der Übersetzung. Neue oder geänderte Texte in alle 7 Dateien unter `src/i18n/translations/` eintragen.
- Kontaktdaten nur in `src/lib/site.ts`.
- Die Kreißsaal-Durchwahl (505 2205) nicht weiter verbreiten: nicht in Titel, Beschreibung, JSON-LD oder `llms.txt`.
- Keine Bewertungssterne in JSON-LD und keine erfundenen Bewertungen.

## Vor jeder Veröffentlichung

`npm run i18n:check`, `npm run build`, `npm run seo:check`
