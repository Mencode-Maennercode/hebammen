'use client';

import Image from 'next/image';
import { Mail } from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';
import { asset, kontakt } from '@/lib/site';
import { titelEbenen, type InhaltProps } from './ebenen';

// Gemeinsamer Inhalt fuer Pop-up (Startseite) UND Unterseite – nur hier aendern.
export default function NachDerGeburt({ ebene }: InhaltProps) {
  const { t } = useI18n();
  const { Titel } = titelEbenen(ebene);

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Intro */}
      <p className="text-lg text-gray-600 leading-relaxed border-s-4 border-brand ps-5">
        {t("Die ersten Stunden und Tage nach der Geburt sind besonders. Wir begleiten Sie einfühlsam – vom ersten Moment im Kreißsaal und auf der Wochenbettstation.")}
      </p>

      {/* Bonding & erste Stunden — image right */}
      <div className="grid md:grid-cols-5 gap-6 items-start">
        <div className="md:col-span-3 space-y-3">
          <Titel className="text-xl font-bold text-gray-900">
            {t("Die ersten Stunden")}
          </Titel>
          <p className="text-gray-600 leading-relaxed">
            {t("Im Anschluss an die Geburt werden Sie für circa 2 Stunden durch uns im Kreißsaal weiter betreut. Wir schauen nach Ihrem Wohlbefinden und dem Ihres Kindes.")}
          </p>
          <p className="text-gray-600 leading-relaxed">
            {t("Der Körperkontakt zwischen Ihnen und Ihrem Kind liegt uns sehr am Herzen. Wir gewährleisten im direkten Anschluss an die Geburt das Bonding – dieser erste gemeinsame Moment ist unersetzlich.")}
          </p>
        </div>
        <div className="md:col-span-2 rounded-2xl overflow-hidden relative aspect-[4/3]">
          <Image
            src={asset('/bilder/bonding-mutter-kind.webp')}
            alt={t("Bonding nach der Geburt")}
            fill
            className="object-cover"
            sizes="300px"
          />
        </div>
      </div>

      <hr className="border-gray-100" />

      {/* Stillen & U1 */}
      <div className="space-y-3">
        <Titel className="text-xl font-bold text-gray-900">
          {t("Stillen & Erstuntersuchung")}
        </Titel>
        <p className="text-gray-600 leading-relaxed">
          {t("Das erste Anlegen erfolgt bei uns im Kreißsaal – wir unterstützen Sie gerne beim Handling und stehen für all Ihre Fragen zur Verfügung.")}
        </p>
        <p className="text-gray-600 leading-relaxed">
          {t("Die Erstuntersuchung (U1) wird von uns Hebammen gemeinsam mit Ihnen durchgeführt. Ein vertrauter Moment, bei dem Sie alles miterleben und nachfragen können.")}
        </p>
      </div>

      <hr className="border-gray-100" />

      {/* Wochenbettstation */}
      <div className="space-y-3">
        <Titel className="text-xl font-bold text-gray-900">
          {t("Wochenbettstation")}
        </Titel>
        <p className="text-gray-600 leading-relaxed">
          {t("Im Anschluss verlegen wir Sie auf die Wochenbettstation, wo Sie herzlich empfangen werden. Dort werden Sie hauptsächlich durch unsere Kolleginnen der Wochenbett- und Säuglingspflege sowie die Stillberaterinnen begleitet.")}
        </p>
        <p className="text-gray-600 leading-relaxed">
          {t("Durch unsere tägliche Wochenbett-Visite stehen wir Ihnen weiterhin unterstützend und beratend zur Seite – für Ihre Genesung, das Stillen und alles rund um Ihr Neugeborenes.")}
        </p>
      </div>

      <hr className="border-gray-100" />

      {/* Ambulante Geburt */}
      <div className="space-y-3">
        <Titel className="text-xl font-bold text-gray-900">
          {t("Ambulante Geburt")}
        </Titel>
        <p className="text-gray-600 leading-relaxed">
          {t("Verläuft alles gut, können Sie etwa 6 Stunden nach der Geburt nach Hause gehen. Dafür brauchen Sie eine Hebamme, die Sie zeitnah im Wochenbett besucht. Besprechen Sie mit ihr vorab das Stoffwechselscreening: Es muss zwischen der 36. und 72. Lebensstunde erfolgen.")}
        </p>
        <p className="text-gray-600 leading-relaxed">
          {t("Vereinbaren Sie außerdem früh einen Termin beim Kinderarzt. Die U2 findet zwischen der 48. Lebensstunde und dem 10. Lebenstag statt.")}
        </p>
      </div>

      {/* CTA */}
      <div className="pt-2 pb-2">
        <a
          href={`mailto:${kontakt.email}`}
          className="inline-flex items-center gap-2 bg-brand text-white px-6 py-3 rounded-full font-semibold hover:bg-brand-dark transition-all hover:scale-105 shadow-md"
        >
          <Mail size={18} />
          {t("E-Mail schreiben")}
        </a>
      </div>
    </div>
  );
}
