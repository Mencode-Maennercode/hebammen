'use client';

import { Phone, Mail, MapPin } from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';
import { kontakt } from '@/lib/site';
import { titelEbenen, type InhaltProps } from './ebenen';

// Gemeinsamer Inhalt fuer Pop-up (Startseite) UND Unterseite – nur hier aendern.
export default function KontaktDaten({ ebene }: InhaltProps) {
  const { t } = useI18n();
  const { Titel } = titelEbenen(ebene);

  return (
    <div className="">
      <div className="bg-brand-cream rounded-3xl p-5 min-[360px]:p-6 sm:p-8">
        <Titel className="text-2xl font-bold text-gray-900 mb-6">{t("Kontaktdaten")}</Titel>

        <div className="space-y-6">
          <a
            href={`tel:${kontakt.termine.tel}`}
            className="flex items-center gap-4 group"
          >
            <div className="w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-2xl bg-brand flex items-center justify-center group-hover:scale-110 transition-transform">
              <Phone size={24} className="text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-500 [text-wrap:wrap]">{t("Termine Sprechstunde / Geburtsplanung")}</p>
              <p className="text-xl font-semibold text-gray-900 group-hover:text-brand transition-colors">
                <bdi dir="ltr">0228 - 505 2201</bdi>
              </p>
            </div>
          </a>

          <a
            href={`tel:${kontakt.pforte.tel}`}
            className="flex items-center gap-4 group"
          >
            <div className="w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-2xl bg-brand flex items-center justify-center group-hover:scale-110 transition-transform">
              <Phone size={24} className="text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-500">{t("Zentrale (Pforte)")}</p>
              <p className="text-xl font-semibold text-gray-900 group-hover:text-brand transition-colors">
                <bdi dir="ltr">0228 - 505 0</bdi>
              </p>
            </div>
          </a>

          <a
            href={`mailto:${kontakt.email}`}
            className="flex items-center gap-4 group"
          >
            <div className="w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-2xl bg-brand flex items-center justify-center group-hover:scale-110 transition-transform">
              <Mail size={24} className="text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-500">{t("E-Mail")}</p>
              <p className="text-base sm:text-lg font-semibold text-gray-900 group-hover:text-brand transition-colors break-words">
                <bdi dir="ltr">info@<wbr />hebammen-<wbr />marienhospital-<wbr />bonn.de</bdi>
              </p>
            </div>
          </a>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-2xl bg-brand flex items-center justify-center">
              <MapPin size={24} className="text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-500">{t("Adresse")}</p>
              <p className="text-base min-[360px]:text-lg font-semibold text-gray-900">
                <span className="min-[320px]:whitespace-nowrap">{kontakt.strasse}</span><br /><bdi dir="ltr">{kontakt.plz} {kontakt.ort}</bdi>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
