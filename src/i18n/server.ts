// Nur auf dem Server/beim Build importieren: enthaelt alle Woerterbuecher.
import { translations, type Dict, type LangCode } from './translations';
import contentTranslations from '@/data/translations.json';

export const woerterbuch = (lang: LangCode): Dict => translations[lang] ?? {};
export const inhaltsWoerterbuch = (lang: LangCode): Dict =>
  (contentTranslations as Record<string, Dict>)[lang] ?? {};

export const uebersetzer = (lang: LangCode) => {
  const w = woerterbuch(lang);
  const i = inhaltsWoerterbuch(lang);
  return {
    t: (de: string) => w[de] ?? de,
    tc: (de: string) => (de ? i[de.trim()] ?? de : de),
  };
};
