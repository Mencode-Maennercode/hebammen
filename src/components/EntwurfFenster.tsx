'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';

/**
 * Ein einziges Fenster fuer alle Entwurfs-Markierungen (siehe Entwurf.tsx).
 * Zeigt immer den Grund der innersten Markierung unter dem Mauszeiger, neben dem
 * Zeiger. Bleibt offen, solange Zeiger auf Markierung oder Fenster ist; das x
 * schliesst es bis der Zeiger die Markierung verlassen hat. Antippen geht auch.
 */
type Zeige = { el: Element; text: string; art: string; x: number; y: number };

const FARBE: Record<string, string> = {
  'Frage offen': 'bg-yellow-300',
  Neu: 'bg-green-400',
  'Entfällt': 'bg-red-400',
};

export function EntwurfFenster() {
  const [z, setZ] = useState<Zeige | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const aktiv = useRef<Element | null>(null);
  const geschlossen = useRef<Element | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const schliessen = useCallback(() => {
    aktiv.current = null;
    geschlossen.current = null;
    setZ(null);
  }, []);

  useEffect(() => {
    const finde = (t: EventTarget | null) => (t instanceof Element ? t.closest('[data-hinweis]') : null);
    const zeige = (el: Element, x: number, y: number) => {
      aktiv.current = el;
      setZ({ el, text: el.getAttribute('data-hinweis') ?? '', art: el.getAttribute('data-art') ?? '', x, y });
    };
    const planeEnde = () => {
      clearTimeout(timer.current);
      timer.current = setTimeout(schliessen, 250);
    };
    const over = (e: MouseEvent) => {
      if (box.current?.contains(e.target as Node)) return clearTimeout(timer.current);
      const el = finde(e.target);
      if (!el) return planeEnde();
      clearTimeout(timer.current);
      if (el === aktiv.current || el === geschlossen.current) return;
      geschlossen.current = null;
      zeige(el, e.clientX, e.clientY);
    };
    const klick = (e: MouseEvent) => {
      if (box.current?.contains(e.target as Node)) return;
      const el = finde(e.target);
      if (!el) return schliessen();
      if (el !== aktiv.current && el !== geschlossen.current) zeige(el, e.clientX, e.clientY);
    };
    const fokus = (e: FocusEvent) => {
      const el = finde(e.target);
      if (!el) return;
      const r = el.getBoundingClientRect();
      zeige(el, r.left, r.bottom - 12);
    };
    const taste = (e: KeyboardEvent) => e.key === 'Escape' && schliessen();
    document.addEventListener('mouseover', over);
    document.addEventListener('click', klick);
    document.addEventListener('focusin', fokus);
    document.addEventListener('keydown', taste);
    return () => {
      clearTimeout(timer.current);
      document.removeEventListener('mouseover', over);
      document.removeEventListener('click', klick);
      document.removeEventListener('focusin', fokus);
      document.removeEventListener('keydown', taste);
    };
  }, [schliessen]);

  // Neben dem Zeiger platzieren, im sichtbaren Bereich halten.
  useLayoutEffect(() => {
    if (!z || !box.current) return;
    const { width: w, height: h } = box.current.getBoundingClientRect();
    const abstand = 10;
    let left = z.x + abstand;
    let top = z.y + abstand;
    if (left + w > window.innerWidth - 8) left = Math.max(8, z.x - w - abstand);
    if (top + h > window.innerHeight - 8) top = Math.max(8, z.y - h - abstand);
    box.current.style.left = `${left}px`;
    box.current.style.top = `${top}px`;
    box.current.style.visibility = 'visible';
  }, [z]);

  if (!z) return null;
  return (
    <div
      ref={box}
      role="dialog"
      aria-label={z.art}
      style={{ left: 0, top: 0, visibility: 'hidden' }}
      className="fixed z-[100] w-[min(24rem,calc(100vw-1rem))] rounded-xl border border-gray-200 bg-white p-4 pe-3 text-sm leading-relaxed text-gray-800 shadow-2xl"
    >
      <div className="mb-2 flex items-center justify-between gap-3">
        <span className="flex items-center gap-2 text-xs font-bold tracking-wide text-gray-500 uppercase">
          <span className={`h-3 w-3 rounded-full ${FARBE[z.art] ?? 'bg-gray-300'}`} />
          {z.art}
        </span>
        <button
          type="button"
          onClick={() => {
            geschlossen.current = z.el;
            aktiv.current = null;
            setZ(null);
          }}
          aria-label="Schließen"
          className="inline-flex h-8 w-8 items-center justify-center rounded-full text-gray-500 hover:bg-gray-100 hover:text-gray-900"
        >
          <X size={18} />
        </button>
      </div>
      {z.text}
    </div>
  );
}
