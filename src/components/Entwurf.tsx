import type { ReactNode } from 'react';

/**
 * Entwurfs-Markierungen fuer die Rechtsseiten (vor Veroeffentlichung entfernen,
 * Weg-Teile loeschen): Gelb = Frage offen, Neu (gruen) = ergaenzt,
 * Weg (rot, durchgestrichen) = gestrichen. Der Grund erscheint beim Darueberfahren
 * oder Antippen in einem Fenster neben dem Mauszeiger (siehe EntwurfFenster).
 *
 * NEXT_PUBLIC_LIVE=1 (Build fuer Netcup): keine Markierungen. Neu und Gelb bleiben als
 * normaler Text, Weg und offene Platzhalter (platzhalter) fallen ganz weg.
 */
export const ENTWURF = process.env.NEXT_PUBLIC_LIVE !== '1';

type Mark = { hinweis: string; children: ReactNode; block?: boolean; platzhalter?: boolean };

function markiere(klasse: string, art: string, { hinweis, children, block, platzhalter }: Mark) {
  const Tag = block ? 'div' : 'span';
  if (!ENTWURF) return art === 'Entfällt' || platzhalter ? null : block ? <div>{children}</div> : <>{children}</>;
  return (
    <Tag data-hinweis={hinweis} data-art={art} tabIndex={0} className={`cursor-help rounded px-1 outline-none ${klasse}`}>
      {children}
    </Tag>
  );
}

export const Gelb = (p: Mark) => markiere('bg-yellow-200 text-gray-900', 'Frage offen', p);
export const Neu = (p: Mark) => markiere('bg-green-200 text-gray-900', 'Neu', p);
export const Weg = (p: Mark) => markiere('bg-red-100 text-gray-500 line-through', 'Entfällt', p);
