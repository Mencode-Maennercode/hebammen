import Unterseite from '@/components/Unterseite';
import { JsonLd, metadaten } from '@/lib/seo';

export const metadata = metadaten('de', 'ueber-uns');

export default function Seite() {
  return (
    <>
      <JsonLd lang="de" slug="ueber-uns" />
      <Unterseite slug="ueber-uns" />
    </>
  );
}
