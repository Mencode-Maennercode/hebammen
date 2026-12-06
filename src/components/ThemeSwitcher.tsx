'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Check, Palette, X } from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';
import { VIDEOS, VIDEO_EVENT, VIDEO_KEY, readVideo } from './HeroVideo';

const STORAGE_KEY = 'hebammen-theme';
const VFILTER_KEY = 'hebammen-vfilter';
const LONG_PRESS_MS = 550;
const MOVE_TOLERANCE = 10;

export const THEMES = [
  { id: 'rose', name: 'Aktuell', swatch: ['#33789E', '#C9A2AD', '#A8656A'] },
  { id: 'petrolsand', name: 'Petrol', swatch: ['#0E5A6B', '#C9A872', '#F1E8D8'] },
  { id: 'logo', name: 'Logo-Farben', swatch: ['#086183', '#98BDCB', '#DCEBF1'] },
] as const;

// Ausgeblendete Schemata: CSS bleibt in globals.css erhalten.
// Zurueckholen: Eintrag in THEMES verschieben. Per ?theme=sand etc. weiterhin aufrufbar.
export const ARCHIVED_THEMES = [
  { id: 'sand', name: 'Sand', swatch: ['#7F6D5E', '#C9BDB0', '#F0EBE4'] },
  { id: 'beige', name: 'Beige', swatch: ['#94806A', '#DCCFBD', '#F6EFE4'] },
  { id: 'champagner', name: 'Champagner', swatch: ['#B39B72', '#E9DDC3', '#FBF5E6'] },
] as const;

type ThemeId = (typeof THEMES)[number]['id'] | (typeof ARCHIVED_THEMES)[number]['id'];
const ALL_IDS: string[] = [...THEMES, ...ARCHIVED_THEMES].map((x) => x.id);

function applyTheme(id: ThemeId) {
  const root = document.documentElement;
  const set = () => {
    if (id === 'rose') root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', id);
  };
  // Weicher Uebergang, wo der Browser View Transitions kennt.
  const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
  if (doc.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    doc.startViewTransition(set);
  } else {
    set();
  }
  try {
    localStorage.setItem(STORAGE_KEY, id);
  } catch {}
}

function readTheme(): ThemeId {
  const attr = document.documentElement.getAttribute('data-theme');
  return attr && ALL_IDS.includes(attr) ? (attr as ThemeId) : 'rose';
}

export default function ThemeSwitcher() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [theme, setTheme] = useState<ThemeId>('rose');
  const [showHint, setShowHint] = useState(false);
  const [isTouch, setIsTouch] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const suppressClickUntil = useRef(0);
  const [bw, setBw] = useState(false);
  const [video, setVideo] = useState(0);

  const openAt = useCallback((x: number, y: number) => {
    setTheme(readTheme());
    setBw(document.documentElement.getAttribute('data-vfilter') === 'bw');
    setVideo(readVideo());
    setPos({ x, y });
    setOpen(true);
    setShowHint(false);
  }, []);

  // Gespeichertes Schema / ?theme=... uebernehmen, Hinweis beim ersten Besuch
  useEffect(() => {
    const touch = window.matchMedia('(pointer: coarse)').matches;
    setIsTouch(touch);
    const q = new URLSearchParams(window.location.search).get('theme');
    if (q && ALL_IDS.includes(q)) {
      applyTheme(q as ThemeId);
    }
    setTheme(readTheme());
    let seen = false;
    try {
      seen = localStorage.getItem('hebammen-hint') === '1';
    } catch {}
    if (!seen) {
      const t1 = setTimeout(() => setShowHint(true), 1800);
      const t2 = setTimeout(() => setShowHint(false), 11000);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }
  }, []);

  useEffect(() => {
    if (!showHint) return;
    try {
      localStorage.setItem('hebammen-hint', '1');
    } catch {}
  }, [showHint]);

  // Rechtsklick + langer Fingerdruck
  useEffect(() => {
    const blocked = (el: EventTarget | null) =>
      el instanceof Element && !!el.closest('input, textarea, select, [contenteditable="true"], [data-no-theme-menu]');

    const onContext = (e: MouseEvent) => {
      if (blocked(e.target)) return;
      e.preventDefault();
      openAt(e.clientX, e.clientY);
    };

    let timer: ReturnType<typeof setTimeout> | null = null;
    let start = { x: 0, y: 0 };
    const cancel = () => {
      if (timer) clearTimeout(timer);
      timer = null;
    };
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1 || blocked(e.target)) return;
      const t = e.touches[0];
      start = { x: t.clientX, y: t.clientY };
      cancel();
      timer = setTimeout(() => {
        suppressClickUntil.current = Date.now() + 700;
        navigator.vibrate?.(15);
        openAt(start.x, start.y);
      }, LONG_PRESS_MS);
    };
    const onTouchMove = (e: TouchEvent) => {
      const t = e.touches[0];
      if (Math.hypot(t.clientX - start.x, t.clientY - start.y) > MOVE_TOLERANCE) cancel();
    };
    const onClickCapture = (e: MouseEvent) => {
      if (Date.now() < suppressClickUntil.current) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    document.addEventListener('contextmenu', onContext);
    document.addEventListener('touchstart', onTouchStart, { passive: true });
    document.addEventListener('touchmove', onTouchMove, { passive: true });
    document.addEventListener('touchend', cancel);
    document.addEventListener('touchcancel', cancel);
    document.addEventListener('click', onClickCapture, true);
    return () => {
      cancel();
      document.removeEventListener('contextmenu', onContext);
      document.removeEventListener('touchstart', onTouchStart);
      document.removeEventListener('touchmove', onTouchMove);
      document.removeEventListener('touchend', cancel);
      document.removeEventListener('touchcancel', cancel);
      document.removeEventListener('click', onClickCapture, true);
    };
  }, [openAt]);

  // Schliessen: Escape, Klick daneben, Scrollen
  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    const onDown = (e: Event) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        if (Date.now() < suppressClickUntil.current) return;
        close();
      }
    };
    const t = setTimeout(() => {
      document.addEventListener('pointerdown', onDown);
    }, 50);
    // Nur bei Breitenaenderung schliessen – die Handy-Tastatur aendert nur die Hoehe
    const startW = window.innerWidth;
    const onResize = () => window.innerWidth !== startW && close();
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      clearTimeout(t);
      document.removeEventListener('pointerdown', onDown);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  // Menue im Viewport halten (Mobil: als Sheet unten)
  const [style, setStyle] = useState<React.CSSProperties>({});
  useEffect(() => {
    if (!open) return;
    const w = Math.min(340, window.innerWidth - 24);
    if (window.innerWidth < 640) {
      setStyle({ left: 12, right: 12, bottom: 12, width: 'auto' });
      return;
    }
    const h = menuRef.current?.offsetHeight ?? 340;
    const left = Math.max(12, Math.min(pos.x, window.innerWidth - w - 12));
    const top = Math.max(12, Math.min(pos.y, window.innerHeight - h - 12));
    setStyle({ left, top, width: w });
  }, [open, pos]);

  const choose = (id: ThemeId) => {
    applyTheme(id);
    setTheme(id);
  };

  const chooseFilter = (isBw: boolean) => {
    setBw(isBw);
    if (isBw) document.documentElement.setAttribute('data-vfilter', 'bw');
    else document.documentElement.removeAttribute('data-vfilter');
    try {
      localStorage.setItem(VFILTER_KEY, isBw ? 'bw' : 'color');
    } catch {}
  };

  const chooseVideo = (i: number) => {
    setVideo(i);
    try {
      localStorage.setItem(VIDEO_KEY, String(i));
    } catch {}
    window.dispatchEvent(new Event(VIDEO_EVENT));
  };

  return (
    <>
      {showHint && !open && (
        <button
          type="button"
          onClick={() => setShowHint(false)}
          className="fixed z-[70] left-1/2 -translate-x-1/2 bottom-5 w-max max-w-[calc(100vw-2rem)] text-left flex items-center gap-3 rounded-full px-5 py-3 text-sm font-medium shadow-2xl animate-fade-in-up bg-gray-900 text-white"
        >
          <Palette size={18} className="shrink-0" />
          <span>
            {isTouch ? t("Finger lange auf den Bildschirm legen") : t("Rechte Maustaste irgendwo auf der Seite")}
            {": "}{t("Farbschema ändern")}
          </span>
        </button>
      )}

      {open && (
        <div
          ref={menuRef}
          role="menu"
          aria-label={t("Farbschema")}
          data-no-theme-menu
          style={style}
          className="fixed z-[80] max-h-[calc(100dvh-24px)] overflow-y-auto overscroll-contain rounded-3xl border border-black/10 bg-white/95 p-2 text-gray-900 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.45)] backdrop-blur-xl animate-fade-in-up"
        >
          <div className="flex items-center justify-between px-3 pb-1 pt-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              {t("Farbschema")}
            </p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t("Menü schließen")}
              className="flex h-7 w-7 items-center justify-center rounded-full text-gray-500 hover:bg-gray-100"
            >
              <X size={16} />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-1.5 px-1 pb-1">
              {THEMES.map((th) => {
                const active = theme === th.id;
                return (
                  <button
                    key={th.id}
                    type="button"
                    role="menuitemradio"
                    aria-checked={active}
                    onClick={() => choose(th.id)}
                    className={`flex items-center gap-2.5 rounded-2xl px-2.5 py-2.5 text-left transition-colors ${
                      active ? 'bg-gray-100 ring-1 ring-gray-300' : 'hover:bg-gray-50'
                    }`}
                  >
                    <span className="flex shrink-0 -space-x-2">
                      {th.swatch.map((c, i) => (
                        <span key={i} className="h-6 w-6 rounded-full border-2 border-white shadow" style={{ background: c }} />
                      ))}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-sm font-semibold leading-tight">{t(th.name)}</span>
                    {active && <Check size={16} className="shrink-0 text-gray-900" />}
                  </button>
                );
              })}
          </div>

          <p className="px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
            {t("Video-Filter")}
          </p>
          <div className="grid grid-cols-2 gap-1.5 px-1 pb-1">
            {[
              { bw: false, label: 'Farbfilter' },
              { bw: true, label: 'Schwarzweiß' },
            ].map((o) => (
              <button
                key={o.label}
                type="button"
                role="menuitemradio"
                aria-checked={bw === o.bw}
                onClick={() => chooseFilter(o.bw)}
                className={`flex items-center justify-between rounded-2xl px-3 py-2.5 text-sm font-semibold transition-colors ${
                  bw === o.bw ? 'bg-gray-100 ring-1 ring-gray-300' : 'hover:bg-gray-50'
                }`}
              >
                {t(o.label)}
                {bw === o.bw && <Check size={16} />}
              </button>
            ))}
          </div>

          <p className="px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
            {t("Video ändern")}
          </p>
          <div className="grid grid-cols-5 gap-1.5 px-1 pb-1">
            {VIDEOS.map((src, i) => (
              <button
                key={src}
                type="button"
                role="menuitemradio"
                aria-checked={video === i}
                aria-label={`Video ${i + 1}`}
                onClick={() => chooseVideo(i)}
                className={`relative aspect-video overflow-hidden rounded-xl bg-gray-200 ${
                  video === i ? 'ring-2 ring-gray-900' : 'opacity-80 hover:opacity-100'
                }`}
              >
                <video src={`${src}#t=1`} muted playsInline preload="metadata" className="h-full w-full object-cover" />
                <span className="absolute bottom-0.5 right-1 text-[10px] font-bold text-white drop-shadow">{i + 1}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
