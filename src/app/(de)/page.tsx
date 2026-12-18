import Startseite from '@/components/Startseite';
import { JsonLd, metadaten } from '@/lib/seo';

export const metadata = metadaten('de');

export default function Seite() {
  return (
    <>
      <JsonLd lang="de" />
      <Startseite />
    </>
  );
}
