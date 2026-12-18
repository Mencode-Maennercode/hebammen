'use client';

import { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import content from '@/data/content.json';
import { useI18n } from '@/i18n/I18nProvider';
import { titelEbenen, type InhaltProps } from './ebenen';

// Gemeinsamer Inhalt fuer Pop-up (Startseite) UND Unterseite. Die Fragen selbst
// kommen aus dem Google Sheet (src/data/content.json).
const gruppen = [...new Set(content.faq.map((f) => f.kategorie || "Allgemein"))].map(
  (k) => [k, content.faq.filter((f) => (f.kategorie || "Allgemein") === k)] as const
);

export default function HaeufigeFragen({ ebene }: InhaltProps) {
  const { t, tc } = useI18n();
  const { Titel } = titelEbenen(ebene);
  const id = useId();
  // Antworten stehen immer im HTML (Suchmaschinen, KI). Auf der Unterseite sind
  // sie aufgeklappt, im Pop-up zugeklappt.
  const [offen, setOffen] = useState<Record<string, boolean>>({});
  const istOffen = (frage: string) => offen[frage] ?? ebene === 2;

  return (
    <div className="space-y-8">
      {gruppen.map(([kategorie, fragen], g) => (
        <div key={kategorie}>
          <Titel className="text-2xl font-bold text-brand mb-6">{t(tc(kategorie))}</Titel>
          <div className="space-y-4">
            {fragen.map((f, i) => {
              const auf = istOffen(f.frage);
              const antwortId = `${id}-${g}-${i}`;
              return (
                <div key={f.frage} className="bg-brand-cream rounded-2xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOffen({ ...offen, [f.frage]: !auf })}
                    className="w-full px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between text-start hover:bg-brand-soft transition-colors"
                    aria-expanded={auf}
                    aria-controls={antwortId}
                  >
                    <span className="font-semibold min-w-0 text-gray-900 pe-4 break-words">{tc(f.frage)}</span>
                    <ChevronDown size={20} className={`text-brand flex-shrink-0 transition-transform duration-300 ${auf ? 'rotate-180' : ''}`} />
                  </button>
                  <div
                    id={antwortId}
                    className={`grid transition-all duration-300 ${auf ? 'grid-rows-[1fr] visible' : 'grid-rows-[0fr] invisible'}`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-4 sm:px-6 pb-5 text-gray-700 leading-relaxed">{tc(f.antwort)}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
