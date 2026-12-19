import type { ReactNode } from 'react';

/**
 * Entwurfs-Markierungen fuer die Rechtsseiten (vor Veroeffentlichung entfernen,
 * Weg-Teile loeschen): Gelb = Frage offen, Neu (gruen) = ergaenzt,
 * Weg (rot, durchgestrichen) = gestrichen. Der Grund erscheint beim Darueberfahren
 * oder Antippen in einem eigenen Fenster.
 */
type Mark = { hinweis: string; children: ReactNode; block?: boolean };

const FENSTER =
  'pointer-events-none absolute start-0 top-full z-50 mt-2 hidden w-[min(24rem,80vw)] rounded-xl border border-gray-200 ' +
  'bg-white p-4 text-start text-sm leading-relaxed font-normal text-gray-800 no-underline shadow-2xl ' +
  'group-hover/mark:block group-focus/mark:block';

function markiere(klasse: string, kopf: string, { hinweis, children, block }: Mark) {
  const Tag = block ? 'div' : 'span';
  return (
    <Tag tabIndex={0} className={`group/mark relative cursor-help rounded px-1 outline-none ${klasse}`}>
      {children}
      <span role="tooltip" className={FENSTER}>
        <span className="mb-1 block text-xs font-bold tracking-wide text-gray-500 uppercase">{kopf}</span>
        {hinweis}
      </span>
    </Tag>
  );
}

export const Gelb = (p: Mark) => markiere('bg-yellow-200 text-gray-900', 'Frage offen', p);
export const Neu = (p: Mark) => markiere('bg-green-200 text-gray-900', 'Ergänzt', p);
export const Weg = (p: Mark) => markiere('bg-red-100 text-gray-500 line-through', 'Gestrichen', p);
