import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Geist, Geist_Mono } from 'next/font/google';
import '@/app/globals.css';
import { CookieBanner } from '@/components/Einwilligung';
import { I18nProvider } from '@/i18n/I18nProvider';
import { inhaltsWoerterbuch, uebersetzer, woerterbuch } from '@/i18n/server';
import { LANGUAGES } from '@/i18n/sprachen';
import type { LangCode } from '@/i18n/translations';
import { SITE_URL, kontakt } from '@/lib/site';

// next/font laedt die Schrift beim Build und liefert sie selbst aus –
// der Browser der Besucher spricht nie mit Google Fonts.
const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin', 'latin-ext', 'cyrillic'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

/** Gilt fuer alle Seiten; Titel, Beschreibung und hreflang kommen aus lib/seo. */
export const basisMetadaten: Metadata = {
  metadataBase: new URL(SITE_URL),
  authors: [{ name: kontakt.name }],
  formatDetection: { telephone: false, address: false, email: false },
  // Nachweis der Search Console, von der bisherigen Website uebernommen
  verification: { google: '7uIqwbZclF1Ci9p6LeAu8leWveiMTZPCGL9wxP-2c04' },
  // Die Vorschau auf GitHub Pages soll nicht neben der echten Seite in Google stehen
  ...(process.env.GITHUB_PAGES === 'true' && { robots: { index: false, follow: false } }),
};

export const basisViewport: Viewport = {
  // Zoomen nie sperren – fuer manche Besucherinnen die einzige Moeglichkeit zu lesen.
  maximumScale: 5,
  userScalable: true,
};

export default function RootShell({ lang, children }: { lang: LangCode; children: ReactNode }) {
  const { t } = uebersetzer(lang);
  return (
    <html lang={lang} dir={LANGUAGES.find((l) => l.code === lang)!.dir} data-theme="petrolsand">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <I18nProvider lang={lang} woerter={woerterbuch(lang)} inhalte={inhaltsWoerterbuch(lang)}>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-brand focus:text-white focus:rounded-lg"
          >
            {t('Zum Hauptinhalt springen')}
          </a>
          {children}
          <CookieBanner />
        </I18nProvider>
      </body>
    </html>
  );
}
