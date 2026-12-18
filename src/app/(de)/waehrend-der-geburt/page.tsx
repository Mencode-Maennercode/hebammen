import Unterseite from '@/components/Unterseite';
import { JsonLd, metadaten } from '@/lib/seo';

export const metadata = metadaten('de', 'waehrend-der-geburt');

export default function Seite() {
  return (
    <>
      <JsonLd lang="de" slug="waehrend-der-geburt" />
      <Unterseite slug="waehrend-der-geburt" />
    </>
  );
}
