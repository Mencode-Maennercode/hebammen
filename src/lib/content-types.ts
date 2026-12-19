// Content Type Interfaces for Google Sheets CMS

export interface AktuellesEntry {
  titel: string;
  text: string;
  bildname: string;
  datum: string;
  kategorie: string;
}

export interface FAQEntry {
  frage: string;
  antwort: string;
  kategorie: string;
}

export interface TippsTricksEntry {
  titel: string;
  inhalt: string;
  kategorie: string;
  bildname?: string;
}

export type ContentType = 'aktuelles' | 'faq' | 'tipps-tricks';

export type ContentData = AktuellesEntry[] | FAQEntry[] | TippsTricksEntry[];

export interface ReviewEntry {
  name: string;
  rating: number;
  text: string;
  date: string;
  /** Von Google uebersetzter Text je Sprache (Places API, languageCode). */
  i18n?: Record<string, { text: string; date: string }>;
}
