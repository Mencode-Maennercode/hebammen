import Unterseite from '@/components/Unterseite';
import { JsonLd, metadaten } from '@/lib/seo';

export const metadata = metadaten('de', 'nach-der-geburt');

export default function Seite() {
  return (
    <>
      <JsonLd lang="de" slug="nach-der-geburt" />
      <Unterseite slug="nach-der-geburt" />
    </>
  );
}
