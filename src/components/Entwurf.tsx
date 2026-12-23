import type { ReactNode } from 'react';
import { EntwurfFenster } from './EntwurfFenster';
import { EntwurfSchalter } from './EntwurfSchalter';

/**
 * Entwurfs-Markierungen fuer die Rechtsseiten (vor Veroeffentlichung entfernen,
 * Weg-Teile loeschen): Gelb = Frage offen, Neu (gruen) = ergaenzt,
 * Weg (rot, durchgestrichen) = gestrichen. Der Grund erscheint beim Darueberfahren
 * oder Antippen in einem Fenster neben dem Mauszeiger (siehe EntwurfFenster).
 *
 * NEXT_PUBLIC_LIVE=1 (Build fuer Netcup): Markierungen versteckt (data-live, siehe globals.css).
 * Neu und Gelb wirken wie normaler Text, Weg, Platzhalter und Entwurfs-Kopf sind unsichtbar.
 * Fuenf schnelle Tipps oder Rechtsklicks binnen 5 Sekunden zeigen alles (EntwurfSchalter).
 */
export const ENTWURF = process.env.NEXT_PUBLIC_LIVE !== '1';

type Mark = { hinweis: string; children: ReactNode; block?: boolean; platzhalter?: boolean };

function markiere(klasse: string, art: string, { hinweis, children, block, platzhalter }: Mark) {
  const Tag = block ? 'div' : 'span';
  const live = ENTWURF ? undefined : art === 'Entfällt' || platzhalter ? 'weg' : 'text';
  return (
    <Tag data-hinweis={hinweis} data-art={art} data-live={live} tabIndex={ENTWURF ? 0 : -1} className={`cursor-help rounded px-1 outline-none ${klasse}`}>
      {children}
    </Tag>
  );
}

export const Gelb = (p: Mark) => markiere('bg-yellow-200 text-gray-900', 'Frage offen', p);
export const Neu = (p: Mark) => markiere('bg-green-200 text-gray-900', 'Neu', p);
export const Weg = (p: Mark) => markiere('bg-red-100 text-gray-500 line-through', 'Entfällt', p);

/** Fenster und Erklaerung oben auf der Seite. Im Live-Build versteckt, bis der Schalter sie zeigt. */
export function EntwurfKopf({ children }: { children: ReactNode }) {
  if (ENTWURF) return <><EntwurfFenster />{children}</>;
  return (
    <>
      <EntwurfSchalter />
      <div data-live="weg"><EntwurfFenster />{children}</div>
    </>
  );
}
