import Unterseite from '@/components/Unterseite';
import { JsonLd, metadaten } from '@/lib/seo';

export const metadata = metadaten('de', 'bewerbung');

export default function Seite() {
  return (
    <>
      <JsonLd lang="de" slug="bewerbung" />
      <Unterseite slug="bewerbung" />
    </>
  );
}
