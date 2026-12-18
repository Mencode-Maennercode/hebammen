import Unterseite from '@/components/Unterseite';
import { JsonLd, metadaten } from '@/lib/seo';

export const metadata = metadaten('de', 'kontakt');

export default function Seite() {
  return (
    <>
      <JsonLd lang="de" slug="kontakt" />
      <Unterseite slug="kontakt" />
    </>
  );
}
