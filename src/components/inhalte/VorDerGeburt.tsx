'use client';

import Image from 'next/image';
import { Calendar } from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';
import { BASE_PATH, links } from '@/lib/site';
import { titelEbenen, type InhaltProps } from './ebenen';

// Gemeinsamer Inhalt fuer Pop-up (Startseite) UND Unterseite – nur hier aendern.
export default function VorDerGeburt({ ebene }: InhaltProps) {
  const { t } = useI18n();
  const { Titel } = titelEbenen(ebene);

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Intro */}
      <p className="text-lg text-gray-600 leading-relaxed border-s-4 border-brand ps-5">
        {t("Bei einer unauffälligen Schwangerschaft liegt die Hauptkommunikation zunächst in den bewährten Händen Ihres Facharztes und Ihrer Hebamme. Sollte es zu Wehentätigkeit, Blasensprung oder anderweitigem akutem Bedarf kommen, melden Sie sich telefonisch im Kreißsaal.")}
      </p>

      {/* Geburtsplanung — image right */}
      <div className="grid md:grid-cols-5 gap-6 items-start">
        <div className="md:col-span-3 space-y-3">
          <Titel className="text-xl font-bold text-gray-900">
            {t("Geburtsplanung")}
          </Titel>
          <p className="text-gray-600 leading-relaxed">
            {t("Kommt es bei der Schwangerschaft zu Risiken, wird in unserer Schwangerenambulanz durch unser Ärzteteam eine Geburtsplanung durchgeführt. Neben der Beratung wird über Ihre Gedanken und Bedürfnisse gesprochen.")}
          </p>
          <p className="text-gray-600 leading-relaxed">
            {t("All dies verschafft uns einen umfassenden Überblick über die aktuelle Situation. Somit sind wir vorbereitet und können bestmöglich auf Sie und Ihr Kind eingehen.")}
          </p>
          <p className="text-sm text-gray-500">{t("Bitte bringen Sie eine Überweisung von Ihrem Facharzt mit.")}</p>
        </div>
        <div className="md:col-span-2 rounded-2xl overflow-hidden relative aspect-[4/3]">
          <Image
            src={`${BASE_PATH}/Hebammen Bilder/vorgeburt/446934_ed88da43ae4044118c559a9112671a7e~mv2.webp`}
            alt={t("Hebamme im Gespräch mit einer Schwangeren im Marienhospital Bonn")}
            fill
            className="object-cover"
            sizes="300px"
          />
        </div>
      </div>

      <hr className="border-gray-100" />

      {/* Geburtseinleitung — image left */}
      <div className="grid md:grid-cols-5 gap-6 items-start">
        <div className="md:col-span-2 rounded-2xl overflow-hidden relative aspect-[4/3] order-last md:order-first">
          <Image
            src={`${BASE_PATH}/Hebammen Bilder/vorgeburt/446934_fdd46a13727f42d3878061231b435ff7~mv2.webp`}
            alt={t("Hebamme überreicht Unterlagen zur Geburt")}
            fill
            className="object-cover"
            sizes="300px"
          />
        </div>
        <div className="md:col-span-3 space-y-3">
          <Titel className="text-xl font-bold text-gray-900">
            {t("Geburtseinleitung")}
          </Titel>
          <p className="text-gray-600 leading-relaxed">
            {t("Wir führen Geburtseinleitungen nach Feststellung einer gegebenen Indikation bei uns im Kreißsaal durch. Die Einleitungsmethode wird individuell auf Sie, Ihren Körper und Ihr Kind abgestimmt.")}
          </p>
          <p className="text-gray-600 leading-relaxed">
            {t("Für die Einleitung werden Sie stationär aufgenommen. Zu den CTG-Kontrollen sind Sie somit jederzeit an den Kreißsaal angebunden.")}
          </p>
        </div>
      </div>

      <hr className="border-gray-100" />

      {/* Weitere Angebote — with small inline image */}
      <div className="space-y-4">
        <Titel className="text-xl font-bold text-gray-900">
          {t("Stationärer Aufenthalt & weitere Angebote")}
        </Titel>
        <div className="grid md:grid-cols-5 gap-6 items-start">
          <div className="md:col-span-3 space-y-3">
            <p className="text-gray-600 leading-relaxed">
              {t("Während eines stationären Aufenthalts führen wir täglich CTG-Kontrollen je nach Bedarf durch und stehen Ihnen bei Fragen und für eine Beratung zur Seite.")}
            </p>
            <p className="text-gray-600 leading-relaxed">
              {t("Einige unserer Kolleginnen bieten alternative therapeutische Ansätze an, darunter Akupunktur, Taping und Laser-Therapie – darauf ausgerichtet, das Wohlbefinden werdender Mütter zu fördern.")}
            </p>
          </div>
          <div className="md:col-span-2 rounded-2xl overflow-hidden relative aspect-[4/3]">
            <Image
              src={`${BASE_PATH}/Hebammen Bilder/vorgeburt/446934_4c7be112e02a4a9aac7700072e2c5bc3~mv2.webp`}
              alt={t("Wartebereich der Geburtshilfe im Marienhospital Bonn")}
              fill
              className="object-cover"
              sizes="300px"
            />
          </div>
        </div>
      </div>

      <hr className="border-gray-100" />

      {/* Geburtsanmeldung */}
      <div className="space-y-3">
        <Titel className="text-xl font-bold text-gray-900">{t("Geburtsanmeldung")}</Titel>
        <p className="text-gray-600 leading-relaxed">
          {t("Ihren Termin zur Geburtsanmeldung vereinbaren Sie bequem online über das Patientenportal der GFO Kliniken.")}
        </p>
      </div>

      {/* CTA */}
      <div className="pt-2 pb-2 flex flex-col sm:flex-row gap-3">
        <a
          href={links.geburtsanmeldung}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 bg-brand text-white px-6 py-3 rounded-full font-semibold hover:bg-brand-dark transition-all hover:scale-105 shadow-md"
        >
          <Calendar size={18} />
          {t("Zur Geburtsanmeldung")}
        </a>
      </div>
    </div>
  );
}
