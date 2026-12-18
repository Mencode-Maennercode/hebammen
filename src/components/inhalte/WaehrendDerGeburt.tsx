'use client';

import Image from 'next/image';
import { useI18n } from '@/i18n/I18nProvider';
import { BASE_PATH, kontakt } from '@/lib/site';
import { FilmNachKlick } from '@/components/KlickInhalt';
import { titelEbenen, type InhaltProps } from './ebenen';

// Gemeinsamer Inhalt fuer Pop-up (Startseite) UND Unterseite – nur hier aendern.
export default function WaehrendDerGeburt({ ebene }: InhaltProps) {
  const { t } = useI18n();
  const { Titel, Unter } = titelEbenen(ebene);

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Intro */}
      <p className="text-lg text-gray-600 leading-relaxed border-s-4 border-brand ps-5">
        {t("Die Geburt ist ein individuelles und unvergessliches Erlebnis. Uns ist wichtig, Ihnen als werdenden Eltern eine ruhige und angenehme Atmosphäre zu schaffen – fachlich kompetent und menschlich nah.")}
      </p>

      {/* Begleitung — image right */}
      <div className="grid md:grid-cols-5 gap-6 items-start">
        <div className="md:col-span-3 space-y-3">
          <Titel className="text-xl font-bold text-gray-900">
            {t("Ihre Begleitung im Kreißsaal")}
          </Titel>
          <p className="text-gray-600 leading-relaxed">
            {t("Unsere 5 Kreißsäle bieten genügend Raum, um unter Wehen verschiedene Positionen einzunehmen. Mit Zuspruch und Atemanleitung begleiten wir Sie einfühlsam durch den gesamten Geburtsablauf.")}
          </p>
          <p className="text-gray-600 leading-relaxed">
            {t("Kommunikation ist uns sehr wichtig. Medizinisch notwendige Maßnahmen werden Ihnen vor dem Hintergrund der individuellen Situation genau erläutert – damit Sie sich jederzeit sicher und gut informiert fühlen.")}
          </p>
        </div>
        <div className="md:col-span-2 rounded-2xl overflow-hidden relative aspect-[4/3]">
          <Image
            src={`${BASE_PATH}/Hebammen Bilder/geburt/446934_0604bb0f60274b0ab6373213a874746f~mv2.webp`}
            alt={t("Flur und Empfang des Kreißsaals im Marienhospital Bonn")}
            fill
            className="object-cover"
            sizes="300px"
          />
        </div>
      </div>

      <hr className="border-gray-100" />

      {/* Schmerzerleichterung — image left */}
      <div className="grid md:grid-cols-5 gap-6 items-start">
        <div className="md:col-span-2 rounded-2xl overflow-hidden relative aspect-[4/3] order-last md:order-first">
          <Image
            src={`${BASE_PATH}/Hebammen Bilder/geburt/446934_ca8d119777204ecf873fb13209019bb1~mv2.webp`}
            alt={t("Geburtswanne im Kreißsaal des Marienhospitals Bonn")}
            fill
            className="object-cover"
            sizes="300px"
          />
        </div>
        <div className="md:col-span-3 space-y-3">
          <Titel className="text-xl font-bold text-gray-900">
            {t("Schmerzerleichterung")}
          </Titel>
          <p className="text-gray-600 leading-relaxed">
            {t("Wünschen Sie Schmerzlinderung, stehen wir Ihnen mit verschiedenen Methoden zur Seite: von Wärme, Massage, Aromatherapie und Homöopathie über medikamentöse Schmerzmittel bis zur Periduralanästhesie (PDA). Eigene Düfte in Form von Öl dürfen Sie gerne mitbringen.")}
          </p>
          <p className="text-gray-600 leading-relaxed">
            {t("Wir beraten Sie gerne und wählen gemeinsam das passende Mittel für Ihre individuelle Geburtssituation und -phase aus.")}
          </p>
        </div>
      </div>

      <hr className="border-gray-100" />

      {/* Unser Team */}
      <div className="space-y-3">
        <Titel className="text-xl font-bold text-gray-900">
          {t("Unser Team für Sie")}
        </Titel>
        <p className="text-gray-600 leading-relaxed">
          {t("Wir als Hebammenteam sind primär für Ihre Betreuung zuständig. Verstärkt werden wir durch unsere Medizinischen Fachangestellten und unser Ärzteteam. Darüber hinaus bilden wir Hebammenstudierende aus.")}
        </p>
        <p className="text-gray-600 leading-relaxed">
          {t("Aufgrund der Level-1 Betreuung sind wir im engen Kontakt mit den Kinderärzten/-ärztinnen, die sich direkt im Haus befinden und auf Abruf schnellstmöglich im Kreißsaal sind.")}
        </p>
      </div>

      <hr className="border-gray-100" />

      {/* Besondere Situationen — with image */}
      <div className="grid md:grid-cols-5 gap-6 items-start">
        <div className="md:col-span-3 space-y-4">
          <Titel className="text-xl font-bold text-gray-900">
            {t("Besondere Geburtssituationen")}
          </Titel>
          <div className="space-y-3">
            <div>
              <Unter className="font-semibold text-gray-900 mb-1">{t("Frühgeburtlichkeit")}</Unter>
              <p className="text-sm text-gray-600 leading-relaxed">
                {t("Als Perinatalzentrum Level 1 bieten wir die höchste Versorgungsstufe in jeder Schwangerschaftswoche. Bereits bei vorzeitigen Wehen, Zervixinsuffizienz oder auffälligen CTGs sind wir für Sie da.")}
              </p>
            </div>
            <div>
              <Unter className="font-semibold text-gray-900 mb-1">{t("Beckenendlagen & Zwillinge")}</Unter>
              <p className="text-sm text-gray-600 leading-relaxed">
                {t("Bei Beckenendlage oder Zwillingen ist eine natürliche Geburt bei uns möglich. Wir bieten außerdem eine äußere Wendung ab der 37. SSW an.")}
              </p>
            </div>
            <div>
              <Unter className="font-semibold text-gray-900 mb-1">{t("Zustand nach Kaiserschnitt / VBAC")}</Unter>
              <p className="text-sm text-gray-600 leading-relaxed">
                {t("Wir bemühen uns, dass Sie nach Möglichkeit vaginal gebären können. Sollte ein Kaiserschnitt notwendig sein, darf Ihre Begleitperson anwesend sein.")}
              </p>
            </div>
            <p className="text-sm font-medium text-gray-900 bg-brand-soft rounded-xl px-4 py-3">
              {t("Bei Beckenendlage, Zwillingen oder Zustand nach Kaiserschnitt ist ein Geburtsplanungsgespräch notwendig. Termine unter")}{" "}
              <a href={`tel:${kontakt.termine.tel}`} className="inline-block py-2 -my-2 text-brand underline underline-offset-2 whitespace-nowrap" dir="ltr">0228 / 505 2201</a>.
            </p>
          </div>
        </div>
        <div className="md:col-span-2 rounded-2xl overflow-hidden relative aspect-[4/3]">
          <Image
            src={`${BASE_PATH}/Hebammen Bilder/geburt/446934_9ed1417ac1634f54a8c4427c9cf3128f~mv2.webp`}
            alt={t("Türschild „Ruhe bitte! Geburt“ im Kreißsaal")}
            fill
            className="object-cover"
            sizes="300px"
          />
        </div>
      </div>

      <hr className="border-gray-100" />

      {/* Film */}
      <div className="space-y-4">
        <Titel className="text-xl font-bold text-gray-900">{t("Einblick in unseren Kreißsaal")}</Titel>
        <div className="aspect-video overflow-hidden rounded-2xl bg-gray-900">
          <FilmNachKlick titel={t("Einblick in unseren Kreißsaal")} nurNachKlick />
        </div>
      </div>
    </div>
  );
}
