import type { Metadata } from 'next';
import RootShell from '@/components/RootShell';
import { pfad } from '@/lib/themen';

export const metadata: Metadata = {
  title: 'Seite nicht gefunden | Hebammen am Marienhospital Bonn',
  robots: { index: false },
};

export default function NichtGefunden() {
  return (
    <RootShell lang="de">
      <main id="main-content" className="flex min-h-screen flex-col items-center justify-center gap-6 bg-brand-cream px-4 text-center">
        <h1 className="text-3xl font-bold text-gray-900 md:text-5xl">Diese Seite gibt es nicht mehr</h1>
        <p className="max-w-md text-lg text-gray-600">Alles Wichtige rund um Ihre Geburt finden Sie auf unserer Startseite.</p>
        <a href={pfad('de')} className="rounded-full bg-brand px-8 py-4 font-semibold text-white hover:bg-brand-dark">
          Zur Startseite
        </a>
      </main>
    </RootShell>
  );
}
