import RootShell, { basisMetadaten, basisViewport } from '@/components/RootShell';
import type { LangCode } from '@/i18n/translations';
import { sprachParams } from '@/lib/seo';

export const metadata = basisMetadaten;
export const viewport = basisViewport;
export const dynamicParams = false;
export const generateStaticParams = sprachParams;

export default async function Layout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  return <RootShell lang={(await params).lang as LangCode}>{children}</RootShell>;
}
