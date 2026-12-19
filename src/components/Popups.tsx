'use client';

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';
import Image from 'next/image';
import { motion, useDragControls } from 'framer-motion';
import { X } from 'lucide-react';
import { FilmNachKlick } from '@/components/KlickInhalt';
import { INHALTE } from '@/components/inhalte';
import { useI18n } from '@/i18n/I18nProvider';
import { asset } from '@/lib/site';
import { SLUGS, pfad, thema, type ThemaSlug } from '@/lib/themen';

/**
 * Pop-ups der Startseite. Welches offen ist, steht in der Adresse
 * (/#vor-der-geburt) – so koennen die Unterseiten ein Pop-up direkt oeffnen und
 * die Zurueck-Taste am Handy schliesst es.
 *
 * Die Inhalte kommen aus INHALTE und sind dieselben wie auf den Unterseiten.
 */
type PopupName = ThemaSlug | 'film';

const POPUPS: PopupName[] = [...SLUGS.filter((s) => thema(s).popup), 'film'];

const abo = (cb: () => void) => {
  window.addEventListener('hashchange', cb);
  window.addEventListener('popstate', cb);
  return () => {
    window.removeEventListener('hashchange', cb);
    window.removeEventListener('popstate', cb);
  };
};

function schliessen() {
  history.replaceState(null, '', location.pathname + location.search);
  window.dispatchEvent(new Event('hashchange'));
}

/** Link mit echter Adresse (fuer Suchmaschinen); der Klick oeffnet das Pop-up. */
export function PopupLink({ popup, className, children }: { popup: PopupName; className?: string; children: ReactNode }) {
  const { lang } = useI18n();
  return (
    <a
      href={pfad(lang, popup === 'film' ? 'waehrend-der-geburt' : popup)}
      className={className}
      onClick={(e) => {
        // Strg-/Mittelklick darf weiter einen neuen Tab oeffnen
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        location.hash = popup;
      }}
    >
      {children}
    </a>
  );
}

export function Popups() {
  const hash = useSyncExternalStore(abo, () => location.hash.slice(1), () => '');
  const offen = POPUPS.find((p) => p === hash);
  return offen ? <Popup key={offen} name={offen} /> : null;
}

const KNOPF_HELL = 'w-11 h-11 shrink-0 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors';
const KNOPF_BILD =
  'absolute top-3 end-3 sm:top-4 sm:end-4 short:top-2.5 z-10 w-11 h-11 shrink-0 rounded-full bg-black/35 backdrop-blur-sm hover:bg-black/55 flex items-center justify-center transition-colors text-white';

function Popup({ name }: { name: PopupName }) {
  const { t } = useI18n();
  const ref = useRef<HTMLDivElement>(null);

  // Handy: Bottom-Sheet (von unten, per Griff nach unten wischbar)
  const [mobil] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 639px)').matches);
  const ziehen = useDragControls();

  // Scroll-Position der Startseite merken und beim Schliessen wiederherstellen
  useEffect(() => {
    const y = window.scrollY;
    return () => {
      requestAnimationFrame(() => window.scrollTo({ top: y, behavior: 'instant' }));
    };
  }, []);

  useEffect(() => {
    const vorher = document.activeElement as HTMLElement | null;
    ref.current?.focus();
    const taste = (e: KeyboardEvent) => e.key === 'Escape' && schliessen();
    document.addEventListener('keydown', taste);
    return () => {
      document.removeEventListener('keydown', taste);
      vorher?.focus?.({ preventScroll: true });
    };
  }, []);

  const zu = (klasse: string) => (
    <button type="button" onClick={schliessen} className={klasse} aria-label={t('Schließen')}>
      <X size={20} />
    </button>
  );

  const rahmen = (breite: string, titel: string, kinder: ReactNode) => (
    <div
      className="modal fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end justify-center sm:items-center sm:p-4"
      onClick={schliessen}
    >
      <motion.div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={titel}
        tabIndex={-1}
        initial={mobil ? { y: '100%' } : { opacity: 0, scale: 0.95 }}
        animate={mobil ? { y: 0 } : { opacity: 1, scale: 1 }}
        transition={mobil ? { type: 'spring', stiffness: 380, damping: 38 } : undefined}
        drag={mobil ? 'y' : false}
        dragControls={ziehen}
        dragListener={false}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.6 }}
        onDragEnd={(_, i) => { if (i.offset.y > 120 || i.velocity.y > 600) schliessen(); }}
        onClick={(e) => e.stopPropagation()}
        className={`relative bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl w-full outline-none pb-[env(safe-area-inset-bottom)] sm:pb-0 ${breite}`}
      >
        <div
          className="absolute inset-x-0 top-0 z-20 flex h-8 touch-none justify-center pt-2 sm:hidden"
          onPointerDown={(e) => ziehen.start(e)}
          aria-hidden
        >
          <span className="h-1.5 w-10 rounded-full bg-gray-400/70 ring-1 ring-white/40" />
        </div>
        {kinder}
      </motion.div>
    </div>
  );

  if (name === 'film') {
    const titel = t('Einblick in unseren Kreißsaal');
    return rahmen(
      'max-w-[min(56rem,calc((100dvh-9rem)*16/9))] short:max-w-[calc((100dvh-6.5rem)*16/9)]',
      titel,
      <div className="p-4 md:p-6 short:p-3">
        <div className="flex items-center justify-between gap-4 mb-4 short:mb-2">
          <h2 className="text-xl sm:text-2xl md:text-3xl short:text-xl font-bold text-gray-900">{titel}</h2>
          {zu(KNOPF_HELL)}
        </div>
        <div className="aspect-video rounded-2xl overflow-hidden bg-gray-900">
          <FilmNachKlick titel={titel} />
        </div>
      </div>
    );
  }

  const q = thema(name);
  const titel = t(q.titel);
  const Inhalt = INHALTE[name];
  const spalte = 'max-h-[calc(100dvh-2.5rem)] sm:max-h-[90dvh] overflow-hidden flex flex-col';

  if (q.bild) {
    return rahmen(
      `max-w-3xl ${spalte}`,
      titel,
      <>
        <div className="relative h-44 sm:h-72 md:h-80 short:h-24 rounded-t-3xl overflow-hidden flex-shrink-0">
          <Image src={asset(q.bild)} alt={t(q.bildText ?? q.titel)} fill className="object-cover" sizes="(max-width: 768px) 100vw, 800px" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
          {zu(KNOPF_BILD)}
          <div className="absolute bottom-4 left-5 right-5 sm:bottom-6 sm:left-8 sm:right-8 short:bottom-3 short:end-20">
            <p className="text-white/80 text-sm font-medium mb-2 short:hidden">{t('Unsere Leistungen')}</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">{titel}</h2>
          </div>
        </div>
        <div className="px-5 sm:px-8 md:px-12 py-7 sm:py-10 overflow-y-auto overscroll-contain flex-1 min-h-0">
          <Inhalt ebene={3} />
        </div>
      </>
    );
  }

  if (name === 'hebammenliste') {
    return rahmen(
      `relative max-w-6xl ${spalte}`,
      titel,
      <>
        <div className="shrink-0 bg-gradient-to-r from-brand to-brand-dark p-5 pe-16 sm:p-8 sm:pe-20 short:py-4 text-white">
          {zu(KNOPF_BILD)}
          <h2 className="text-2xl sm:text-3xl short:text-2xl font-bold mb-1 sm:mb-2 short:mb-0">{titel}</h2>
          {q.untertitel && <p className="text-white/90 short:hidden">{t(q.untertitel)}</p>}
        </div>
        <div className="min-h-0 flex-1 p-4 sm:p-8 overflow-y-auto overscroll-contain">
          <Inhalt ebene={3} />
        </div>
      </>
    );
  }

  return rahmen(
    `${name === 'faq' ? 'max-w-4xl' : 'max-w-2xl'} ${spalte}`,
    titel,
    <>
      <div className="flex-shrink-0 px-5 sm:px-8 md:px-12 pt-5 sm:pt-8 md:pt-10 pb-4 sm:pb-6 short:py-3 flex items-center justify-between gap-4 border-b border-gray-100">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">{titel}</h2>
        {zu(KNOPF_HELL)}
      </div>
      <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 sm:px-8 md:px-12 py-6 sm:py-8">
        <Inhalt ebene={3} />
      </div>
    </>
  );
}
