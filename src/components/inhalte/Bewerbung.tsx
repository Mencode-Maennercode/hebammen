'use client';

import { Heart, Mail } from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';
import { kontakt } from '@/lib/site';
import { titelEbenen, type InhaltProps } from './ebenen';

// Gemeinsamer Inhalt fuer Pop-up (Startseite) UND Unterseite – nur hier aendern.
export default function Bewerbung({ ebene }: InhaltProps) {
  const { t } = useI18n();
  const { Titel, Unter } = titelEbenen(ebene);

  return (
    <div className="space-y-6">
      <p className="text-lg text-gray-700 leading-relaxed">
        {t("Du suchst einen Ort, an dem dein Können geschätzt wird und du jeden Tag kleine Wunder begleiten darfst?")}
      </p>
      <p className="text-lg text-gray-700 leading-relaxed">
        {t("Dann bist du bei uns genau richtig.")}
      </p>

      <div className="bg-brand-soft rounded-2xl p-6 my-8">
        <Titel className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Heart size={24} className="text-brand" />
          {t("Wir suchen Verstärkung:")}
        </Titel>
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-gray-900 font-semibold">
            <div className="w-2 h-2 rounded-full bg-brand" />
            {t("Dienstbeleghebamme (m/w/d)")}
          </div>
        </div>
      </div>

      <p className="text-gray-700 leading-relaxed">
        {t("Als Dienstbeleghebamme wirst du Teil eines bunt gemischten, engagierten Teams und begleitest selbstständig und eigenverantwortlich ein großes Spektrum an Geburten – auch Zwillingsgeburten und vaginale Geburten aus Beckenendlage. Wir haben darin jahrelange Erfahrung und teilen unser Wissen gern mit dir.")}
      </p>
      <p className="text-gray-700 leading-relaxed">
        {t("Du arbeitest nicht nur im Kreißsaal, sondern auch in der Schwangerenambulanz und auf den Stationen. Ob Berufsanfängerin oder erfahrene Kollegin (m/w/d): Wir freuen uns auf dich.")}
      </p>

      <div>
        <Unter className="font-semibold text-gray-900 mb-3">{t("Das wünschen wir uns von dir")}</Unter>
        <ul className="list-disc space-y-2 ps-5 text-gray-700">
          <li>{t("Abgeschlossene Ausbildung oder Bachelorstudium als Hebamme (m/w/d)")}</li>
          <li>{t("Teamfähigkeit, Flexibilität und ein freundliches, offenes Wesen")}</li>
          <li>{t("Interesse an frauenorientierter Geburtshilfe im Drei-Schicht-System und Freude daran, Hebammenstudierende anzuleiten")}</li>
        </ul>
      </div>

      <div className="border-t border-gray-200 pt-6">
        <Unter className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Mail size={20} className="text-brand" />
          {t("Bewerbung einreichen")}
        </Unter>
        <p className="text-gray-700 mb-4">
          {t("Schicke deine Bewerbung an folgende E-Mail-Adresse:")}
        </p>
        <a
          href={`mailto:${kontakt.bewerbung}`}
          className="inline-flex max-w-full items-center gap-2 px-6 py-3 bg-brand text-white rounded-2xl sm:rounded-full font-semibold hover:bg-brand-dark transition-all hover:scale-105 shadow-lg"
        >
          <Mail size={20} />
          <span className="break-words">bewerbung@<wbr />hebammen-<wbr />marienhospital-<wbr />bonn.de</span>
        </a>
      </div>

      <p className="text-lg text-gray-700 leading-relaxed pt-6 border-t border-gray-200">
        {t("Wir freuen uns darauf, dich kennenzulernen!")}
      </p>
    </div>
  );
}
