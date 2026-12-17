'use client';

import { useSyncExternalStore } from 'react';
import { BASE_PATH } from '@/lib/site';
import { useI18n } from '@/i18n/I18nProvider';

/**
 * Einwilligung fuer Google Maps und YouTube (§ 25 Abs. 1 TDDDG).
 * null = noch nicht entschieden (Banner sichtbar), 'ja' = automatisch laden, 'nein' = Zwei-Klick-Loesung.
 */
type Wahl = 'ja' | 'nein' | null;

const KEY = 'hebammen-einwilligung';
const EVENT = 'hebammen-einwilligung';
let wahl: Wahl | undefined;
let offen = false; // Banner ueber "Cookie-Einstellungen" erneut geoeffnet

function lesen(): Wahl {
  if (wahl === undefined) {
    wahl = null;
    try {
      const v = localStorage.getItem(KEY);
      if (v === 'ja' || v === 'nein') wahl = v;
    } catch {}
  }
  return wahl;
}

function setzen(v: 'ja' | 'nein') {
  wahl = v;
  offen = false;
  try {
    localStorage.setItem(KEY, v);
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}

function abo(cb: () => void) {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
}

export function useEinwilligung(): boolean {
  return useSyncExternalStore(abo, () => lesen() === 'ja', () => false);
}

export function CookieEinstellungen({ className }: { className?: string }) {
  const { t } = useI18n();
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        offen = true;
        window.dispatchEvent(new Event(EVENT));
      }}
    >
      {t('Cookie-Einstellungen')}
    </button>
  );
}

export function CookieBanner() {
  const { t } = useI18n();
  const sichtbar = useSyncExternalStore(abo, () => offen || lesen() === null, () => false);
  if (!sichtbar) return null;

  const knopf =
    'min-h-11 rounded-full border-2 border-brand px-4 py-2 text-sm font-semibold transition-colors bg-white text-brand hover:bg-brand hover:text-white lg:min-w-36';
  return (
    <section
      aria-label={t('Cookie-Einstellungen')}
      className="fixed inset-x-0 bottom-0 z-[60] max-h-[85dvh] overflow-y-auto rounded-t-3xl border-t border-black/5 bg-white shadow-[0_-8px_30px_rgba(0,0,0,0.12)] lg:rounded-none"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-8 lg:flex-row lg:items-center lg:gap-10">
        <div className="min-w-0 lg:flex-1">
          <p className="font-semibold text-gray-900">{t('Karte und Film direkt anzeigen?')}</p>
          <p className="mt-1.5 text-[13px] leading-relaxed text-gray-600 sm:text-sm">
            {t('Wenn Sie akzeptieren, laden wir Google Maps und YouTube automatisch. Dabei werden Daten wie Ihre IP-Adresse an Google (auch in die USA) übertragen und Cookies können gesetzt werden. Sie können Ihre Wahl jederzeit über „Cookie-Einstellungen“ ändern.')}{' '}
            <a href={`${BASE_PATH}/datenschutz/`} className="text-brand underline underline-offset-2">
              {t('Mehr dazu')}
            </a>
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:mx-auto sm:w-full sm:max-w-md lg:mx-0 lg:w-auto lg:max-w-none lg:shrink-0">
          <button type="button" className={knopf} onClick={() => setzen('nein')}>{t('Ablehnen')}</button>
          <button type="button" className={knopf} onClick={() => setzen('ja')}>{t('Akzeptieren')}</button>
        </div>
      </div>
    </section>
  );
}
