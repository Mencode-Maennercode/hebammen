'use client';

import { Calendar } from 'lucide-react';
import { KarteNachKlick } from '@/components/KlickInhalt';
import { useI18n } from '@/i18n/I18nProvider';
import { links } from '@/lib/site';
import KontaktDaten from './KontaktDaten';
import type { InhaltProps } from './ebenen';

// Unterseite /kontakt/. Die Kontaktkarte teilt sie sich mit der Startseite.
export default function Kontakt({ ebene }: InhaltProps) {
  const { t } = useI18n();
  return (
    <div className="space-y-8">
      <p className="text-lg text-gray-600 leading-relaxed">
        {t("Vereinbaren Sie Ihren Termin zur Geburtsanmeldung, melden Sie sich für ein Geburtsplanungsgespräch unter 0228 / 505 2201 oder schicken Sie uns Ihre Fragen per E-Mail.")}
      </p>
      <a
        href={links.geburtsanmeldung}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 font-semibold text-white transition-colors hover:bg-brand-dark"
      >
        <Calendar size={18} />
        {t("Zur Geburtsanmeldung")}
      </a>
      <KontaktDaten ebene={ebene} />
      <div className="overflow-hidden rounded-3xl">
        <KarteNachKlick />
      </div>
    </div>
  );
}
