import Unterseite from '@/components/Unterseite';
import type { LangCode } from '@/i18n/translations';
import { JsonLd, metadaten } from '@/lib/seo';
import { SLUGS, type ThemaSlug } from '@/lib/themen';

type Props = { params: Promise<{ lang: string; thema: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => SLUGS.map((thema) => ({ thema }));

const lesen = async (params: Props['params']) => {
  const { lang, thema } = await params;
  return { lang: lang as LangCode, slug: thema as ThemaSlug };
};

export const generateMetadata = async ({ params }: Props) => {
  const { lang, slug } = await lesen(params);
  return metadaten(lang, slug);
};

export default async function Seite({ params }: Props) {
  const { lang, slug } = await lesen(params);
  return (
    <>
      <JsonLd lang={lang} slug={slug} />
      <Unterseite slug={slug} />
    </>
  );
}
