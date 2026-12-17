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
    'flex-1 rounded-full border-2 border-brand px-4 py-2.5 text-sm font-semibold transition-colors bg-white text-brand hover:bg-brand hover:text-white';
  return (
    <section
      aria-label={t('Cookie-Einstellungen')}
      className="fixed inset-x-3 bottom-3 z-[60] rounded-2xl border border-black/5 bg-white p-5 shadow-2xl sm:start-4 sm:end-auto sm:bottom-4 sm:max-w-md"
    >
      <p className="font-semibold text-gray-900">{t('Karte und Film direkt anzeigen?')}</p>
      <p className="mt-2 text-sm leading-relaxed text-gray-600">
        {t('Wenn Sie akzeptieren, laden wir Google Maps und YouTube automatisch. Dabei werden Daten wie Ihre IP-Adresse an Google (auch in die USA) übertragen und Cookies können gesetzt werden. Sie können Ihre Wahl jederzeit über „Cookie-Einstellungen“ ändern.')}{' '}
        <a href={`${BASE_PATH}/datenschutz/`} className="text-brand underline underline-offset-2">
          {t('Mehr dazu')}
        </a>
      </p>
      <div className="mt-4 flex gap-3">
        <button type="button" className={knopf} onClick={() => setzen('nein')}>{t('Ablehnen')}</button>
        <button type="button" className={knopf} onClick={() => setzen('ja')}>{t('Akzeptieren')}</button>
      </div>
    </section>
  );
}
