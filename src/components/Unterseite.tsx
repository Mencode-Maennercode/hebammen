'use client';

import Image from 'next/image';
import { ArrowLeft, ArrowRight, Calendar, Mail, Phone } from 'lucide-react';
import { CookieEinstellungen } from '@/components/Einwilligung';
import { INHALTE } from '@/components/inhalte';
import { LANGUAGES, useI18n } from '@/i18n/I18nProvider';
import { BASE_PATH, LOGO, asset, kontakt, links } from '@/lib/site';
import { SLUGS, pfad, thema, type ThemaSlug } from '@/lib/themen';

const MENUE = [
  ['home', 'Start'],
  ['leistungen', 'Leistungen'],
  ['team', 'Team'],
  ['ueber-uns', 'Über uns'],
  ['kontakt', 'Kontakt'],
] as const;

/**
 * Einstiegsseite fuer Besucherinnen aus Google und KI-Suchen. Zeigt denselben
 * Inhalt wie das Pop-up der Startseite (INHALTE); alle weiteren Wege fuehren
 * auf die Startseite, dort gelten nur die Pop-ups.
 */
export default function Unterseite({ slug }: { slug: ThemaSlug }) {
  const { lang, t } = useI18n();
  const q = thema(slug);
  const Inhalt = INHALTE[slug];
  const start = pfad(lang);

  return (
    <div className="min-h-screen bg-brand-cream">
      <header className="sticky top-0 z-40 border-b border-black/5 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-6 lg:px-8">
          <a href={start} className="flex min-w-0 items-center gap-3" aria-label={t('Zur Startseite')}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={LOGO} alt="" width={56} height={56} className="h-12 w-12 shrink-0 object-contain sm:h-14 sm:w-14" />
            <span className="min-w-0" dir="ltr">
              <span className="block text-sm leading-tight font-semibold text-brand sm:text-base">Hebammen am Marienhospital</span>
              <span className="hidden text-xs text-brand-dark min-[390px]:block sm:text-sm">Sanne, Wald &amp; Partnerinnen</span>
            </span>
          </a>
          <nav className="hidden items-center gap-7 lg:flex" aria-label={t('Hauptnavigation')}>
            {MENUE.map(([ziel, name]) => (
              <a key={ziel} href={`${start}#${ziel}`} className="font-medium text-gray-700 transition-colors hover:text-brand">
                {t(name)}
              </a>
            ))}
          </nav>
          <a
            href={start}
            className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
          >
            <ArrowLeft size={16} className="rtl:-scale-x-100" />
            <span className="hidden sm:inline">{t('Zur Startseite')}</span>
            <span className="sm:hidden">{t('Start')}</span>
          </a>
        </div>
      </header>

      <main id="main-content">
        <div className="relative flex min-h-64 items-end overflow-hidden bg-gradient-to-br from-brand to-brand-dark md:min-h-96">
          {q.bild && (
            <>
              <Image src={asset(q.bild)} alt={t(q.bildText ?? q.titel)} fill priority className="object-cover object-[50%_30%]" sizes="100vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />
            </>
          )}
          <div className="relative mx-auto w-full max-w-5xl px-4 pb-8 pt-16 text-white sm:px-6 md:pb-12">
            <nav aria-label="Breadcrumb" className="mb-3 text-sm text-white/85">
              <a href={start} className="-my-3 inline-block py-3 underline underline-offset-2 hover:text-white">{t('Start')}</a>
              <span aria-hidden className="mx-2">/</span>
              <span aria-current="page">{t(q.titel)}</span>
            </nav>
            <h1 className="text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
              {t(q.titel)} <span className="mt-1 block text-lg font-medium text-white/90 sm:text-xl">{t('Hebammen am Marienhospital Bonn')}</span>
            </h1>
            {q.untertitel && <p className="mt-3 text-white/90">{t(q.untertitel)}</p>}
          </div>
        </div>

        <article className="mx-auto max-w-5xl px-4 py-8 sm:px-6 md:py-14">
          <div className="rounded-3xl bg-white p-5 shadow-sm sm:p-10 md:p-12">
            <Inhalt ebene={2} />
          </div>
        </article>

        {slug !== 'kontakt' && (
          <section className="bg-gradient-to-br from-brand to-brand-dark text-white">
            <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
              <h2 className="text-2xl font-bold md:text-3xl">{t('Wir freuen uns auf Sie')}</h2>
              <p className="mt-2 text-white/90">
                {kontakt.name}, <span className="inline-block">{kontakt.strasse}, {kontakt.plz} {kontakt.ort}</span>
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a href={links.geburtsanmeldung} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-brand transition-colors hover:bg-brand-soft">
                  <Calendar size={18} />
                  {t('Zur Geburtsanmeldung')}
                </a>
                <a href={`tel:${kontakt.termine.tel}`} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border-2 border-white px-6 py-3 font-semibold transition-colors hover:bg-white/10">
                  <Phone size={18} />
                  <span className="text-center">{t('Geburtsplanung')} <span dir="ltr" className="inline-block whitespace-nowrap">{kontakt.termine.anzeige}</span></span>
                </a>
                <a href={`mailto:${kontakt.email}`} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border-2 border-white px-6 py-3 font-semibold transition-colors hover:bg-white/10">
                  <Mail size={18} />
                  {t('E-Mail schreiben')}
                </a>
              </div>
            </div>
          </section>
        )}

        <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
          <h2 className="text-2xl font-bold text-gray-900">{t('Weitere Themen auf unserer Startseite')}</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {SLUGS.filter((s) => s !== slug).map((s) => (
              <li key={s}>
                <a
                  href={`${start}#${s}`}
                  className="flex min-h-14 items-center justify-between gap-3 rounded-2xl bg-white px-5 py-3 font-semibold text-gray-900 shadow-sm transition-colors hover:text-brand"
                >
                  {t(thema(s).titel)}
                  <ArrowRight size={18} className="text-brand rtl:-scale-x-100" />
                </a>
              </li>
            ))}
          </ul>
          <a
            href={start}
            className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-brand px-8 py-4 font-semibold text-white transition-colors hover:bg-brand-dark"
          >
            <ArrowLeft size={18} className="rtl:-scale-x-100" />
            {t('Zur Startseite')}
          </a>
        </section>
      </main>

      <footer className="bg-gray-900 text-gray-300">
        <div className="mx-auto max-w-5xl space-y-5 px-4 py-10 text-sm sm:px-6">
          <nav aria-label={t('Sprache auswählen')} className="flex flex-wrap gap-x-5 gap-y-1">
            {LANGUAGES.map((l) => (
              <a
                key={l.code}
                href={pfad(l.code, slug)}
                lang={l.code}
                hrefLang={l.code}
                aria-current={l.code === lang ? 'true' : undefined}
                className="inline-flex min-h-11 items-center hover:text-white aria-[current]:font-semibold aria-[current]:text-white"
              >
                {l.name}
              </a>
            ))}
          </nav>
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-white/10 pt-5">
            <p>© {new Date().getFullYear()} {kontakt.name}</p>
            <div className="flex flex-wrap gap-x-5">
              <a href={`${BASE_PATH}/impressum/`} className="inline-flex min-h-11 items-center hover:text-white">{t('Impressum')}</a>
              <a href={`${BASE_PATH}/datenschutz/`} className="inline-flex min-h-11 items-center hover:text-white">{t('Datenschutz')}</a>
              <CookieEinstellungen className="min-h-11 hover:text-white" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
