// Sprachen der Website – ohne 'use client', damit Server (Metadaten, Sitemap)
// und Browser dieselbe Liste nutzen.
import type { LangCode } from './translations';

export const LANGUAGES: { code: LangCode; name: string; dir: 'ltr' | 'rtl'; og: string }[] = [
  { code: 'de', name: 'Deutsch', dir: 'ltr', og: 'de_DE' },
  { code: 'en', name: 'English', dir: 'ltr', og: 'en_GB' },
  { code: 'tr', name: 'Türkçe', dir: 'ltr', og: 'tr_TR' },
  { code: 'ar', name: 'العربية', dir: 'rtl', og: 'ar_AR' },
  { code: 'ru', name: 'Русский', dir: 'ltr', og: 'ru_RU' },
  { code: 'pl', name: 'Polski', dir: 'ltr', og: 'pl_PL' },
  { code: 'fr', name: 'Français', dir: 'ltr', og: 'fr_FR' },
  { code: 'es', name: 'Español', dir: 'ltr', og: 'es_ES' },
];

/** Alle Sprachen mit eigener Adresse (/en/, /tr/ …). Deutsch liegt auf /. */
export const FREMDSPRACHEN = LANGUAGES.filter((l) => l.code !== 'de').map((l) => l.code);

/** Datumsformat passend zur gewaehlten Sprache. */
export const LOCALES: Record<LangCode, string> = {
  de: 'de-DE', en: 'en-GB', tr: 'tr-TR', ar: 'ar', ru: 'ru-RU', pl: 'pl-PL', fr: 'fr-FR', es: 'es-ES',
};
