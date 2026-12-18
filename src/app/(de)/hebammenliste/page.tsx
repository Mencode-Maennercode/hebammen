import Unterseite from '@/components/Unterseite';
import { JsonLd, metadaten } from '@/lib/seo';

export const metadata = metadaten('de', 'hebammenliste');

export default function Seite() {
  return (
    <>
      <JsonLd lang="de" slug="hebammenliste" />
      <Unterseite slug="hebammenliste" />
    </>
  );
}
