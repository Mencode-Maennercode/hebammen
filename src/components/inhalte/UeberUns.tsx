'use client';

import Image from 'next/image';
import content from '@/data/content.json';
import { useI18n } from '@/i18n/I18nProvider';
import { asset } from '@/lib/site';
import UeberUnsText from './UeberUnsText';
import { titelEbenen, type InhaltProps } from './ebenen';

const dienstbeleg = content.faq.find((f) => /dienstbeleg/i.test(f.frage));

// Unterseite /ueber-uns/. Der Einleitungstext ist derselbe wie auf der Startseite.
export default function UeberUns({ ebene }: InhaltProps) {
  const { t, tc } = useI18n();
  const { Titel, Unter } = titelEbenen(ebene);
  return (
    <div className="space-y-10">
      <div className="space-y-4">
        <UeberUnsText />
      </div>
      {dienstbeleg && (
        <div className="space-y-3">
          <Titel className="text-xl font-bold text-gray-900 md:text-2xl">{tc(dienstbeleg.frage)}</Titel>
          <p className="text-gray-600 leading-relaxed">{tc(dienstbeleg.antwort)}</p>
        </div>
      )}
      <div className="space-y-6">
        <Titel className="text-xl font-bold text-gray-900 md:text-2xl">{t("Unser Team")}</Titel>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {content.team.map((m) => (
            <li key={m.name} className="min-w-0">
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-brand/20">
                {m.image && (
                  <Image src={asset(m.image)} alt={`${m.name.trim()}, Hebamme`} fill className="object-cover" sizes="200px" />
                )}
              </div>
              <Unter className="mt-2 font-semibold text-gray-900">{m.name}</Unter>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
