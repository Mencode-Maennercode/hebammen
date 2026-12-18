'use client';

import { createContext, useContext, useMemo, type ReactNode } from 'react';
import type { Dict, LangCode } from './translations';

export { LANGUAGES, LOCALES } from './sprachen';

/**
 * Mehrsprachigkeit ohne Fremddienst: Die deutschen Texte sind zugleich die
 * Schluessel (`t('Kontakt')`). Fehlt eine Uebersetzung, erscheint der deutsche
 * Text – die Seite bricht also nie. `npm run i18n:check` listet fehlende Texte.
 *
 * Die Sprache steht in der Adresse (/ = Deutsch, /en/, /tr/ …), damit
 * Suchmaschinen jede Fassung finden. Der Server reicht nur das Woerterbuch der
 * aktiven Sprache herein – der Browser laedt nie alle acht.
 *
 * tc() uebersetzt Inhalte aus dem Google Sheet (Aktuelles, FAQ, Bewertungen),
 * siehe scripts/translate-content.mjs.
 */
type Ctx = { lang: LangCode; t: (de: string) => string; tc: (de: string) => string };
const I18nContext = createContext<Ctx>({ lang: 'de', t: (s) => s, tc: (s) => s });

export function I18nProvider({
  lang,
  woerter,
  inhalte,
  children,
}: {
  lang: LangCode;
  woerter: Dict;
  inhalte: Dict;
  children: ReactNode;
}) {
  const value = useMemo<Ctx>(
    () => ({
      lang,
      t: (de) => woerter[de] ?? de,
      tc: (de) => (de ? inhalte[de.trim()] ?? de : de),
    }),
    [lang, woerter, inhalte]
  );
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export const useI18n = () => useContext(I18nContext);
