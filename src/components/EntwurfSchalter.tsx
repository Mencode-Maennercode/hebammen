'use client';

import { useEffect } from 'react';

/**
 * Versteckter Schalter fuer die Entwurfs-Markierungen im Live-Build (siehe Entwurf.tsx):
 * 5 kurze Tipps (Touch) oder 5 Rechtsklicks binnen 5 Sekunden zeigen sie, noch einmal 5 verstecken sie.
 * Wischen zaehlt nicht, damit normales Scrollen nichts ausloest.
 */
export function EntwurfSchalter() {
  useEffect(() => {
    const html = document.documentElement;
    let zeiten: number[] = [];
    let start: { x: number; y: number; t: number } | null = null;
    const zaehle = () => {
      const jetzt = Date.now();
      zeiten = [...zeiten.filter((t) => jetzt - t < 5000), jetzt];
      if (zeiten.length < 5) return;
      zeiten = [];
      html.classList.toggle('entwurf');
    };
    const runter = (e: PointerEvent) => {
      start = e.pointerType === 'touch' ? { x: e.clientX, y: e.clientY, t: Date.now() } : null;
    };
    const hoch = (e: PointerEvent) => {
      if (!start || e.pointerType !== 'touch') return;
      const tipp = Date.now() - start.t < 400 && Math.hypot(e.clientX - start.x, e.clientY - start.y) < 12;
      start = null;
      if (tipp) zaehle();
    };
    const rechts = (e: MouseEvent) => {
      if (!(e instanceof PointerEvent) || e.pointerType !== 'touch') zaehle();
    };
    document.addEventListener('pointerdown', runter);
    document.addEventListener('pointerup', hoch);
    document.addEventListener('contextmenu', rechts);
    return () => {
      document.removeEventListener('pointerdown', runter);
      document.removeEventListener('pointerup', hoch);
      document.removeEventListener('contextmenu', rechts);
      html.classList.remove('entwurf');
    };
  }, []);
  return null;
}
