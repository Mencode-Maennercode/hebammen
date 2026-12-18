import Unterseite from '@/components/Unterseite';
import { JsonLd, metadaten } from '@/lib/seo';

export const metadata = metadaten('de', 'faq');

export default function Seite() {
  return (
    <>
      <JsonLd lang="de" slug="faq" />
      <Unterseite slug="faq" />
    </>
  );
}
