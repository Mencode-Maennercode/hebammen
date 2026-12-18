import RootShell, { basisMetadaten, basisViewport } from '@/components/RootShell';

export const metadata = basisMetadaten;
export const viewport = basisViewport;

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="de">{children}</RootShell>;
}
