import Unterseite from '@/components/Unterseite';
import { JsonLd, metadaten } from '@/lib/seo';

export const metadata = metadaten('de', 'vor-der-geburt');

export default function Seite() {
  return (
    <>
      <JsonLd lang="de" slug="vor-der-geburt" />
      <Unterseite slug="vor-der-geburt" />
    </>
  );
}
