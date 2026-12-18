import Startseite from '@/components/Startseite';
import type { LangCode } from '@/i18n/translations';
import { JsonLd, metadaten } from '@/lib/seo';

type Props = { params: Promise<{ lang: string }> };

export const generateMetadata = async ({ params }: Props) => metadaten((await params).lang as LangCode);

export default async function Seite({ params }: Props) {
  return (
    <>
      <JsonLd lang={(await params).lang as LangCode} />
      <Startseite />
    </>
  );
}
