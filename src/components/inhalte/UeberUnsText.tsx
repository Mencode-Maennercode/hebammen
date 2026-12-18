'use client';

import { useI18n } from '@/i18n/I18nProvider';

// Gemeinsamer Text fuer den Abschnitt der Startseite UND die Unterseite – nur hier aendern.
export default function UeberUnsText() {
  const { t } = useI18n();
  return (
    <>
      <p className="text-lg text-gray-600 leading-relaxed">
        {t("Wir Hebammen sind in einem Dienstbelegsystem am St. Marien Hospital in Bonn tätig. Unser Team vereint langjährige Erfahrung mit modernsten Methoden der Geburtshilfe.")}
      </p>
      <p className="text-lg text-gray-600 leading-relaxed">
        {t("Jede Geburt ist einzigartig, und wir verstehen es als unsere Aufgabe, Sie individuell und einfühlsam durch diese besondere Zeit zu begleiten. Ihr Wohlbefinden und das Ihres Kindes stehen dabei immer im Mittelpunkt.")}
      </p>
    </>
  );
}
