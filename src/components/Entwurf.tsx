import type { ReactNode } from 'react';

/**
 * Entwurfs-Markierungen fuer die Rechtsseiten (vor Veroeffentlichung entfernen,
 * Weg-Teile loeschen): Gelb = Frage offen, Neu (gruen) = ergaenzt,
 * Weg (rot, durchgestrichen) = gestrichen. Der Grund steht im Hover-Text.
 */
type Mark = { hinweis: string; children: ReactNode; block?: boolean };

function markiere(klasse: string, { hinweis, children, block }: Mark) {
  const Tag = block ? 'div' : 'span';
  return (
    <Tag title={hinweis} tabIndex={0} className={`cursor-help rounded px-1 ${klasse}`}>
      {children}
    </Tag>
  );
}

export const Gelb = (p: Mark) => markiere('bg-yellow-200 text-gray-900', p);
export const Neu = (p: Mark) => markiere('bg-green-200 text-gray-900', p);
export const Weg = (p: Mark) => markiere('bg-red-100 text-gray-500 line-through', p);
