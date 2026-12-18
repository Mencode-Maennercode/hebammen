import type { ComponentType } from 'react';
import type { ThemaSlug } from '@/lib/themen';
import type { InhaltProps } from './ebenen';
import Bewerbung from './Bewerbung';
import HaeufigeFragen from './HaeufigeFragen';
import Hebammenliste from './Hebammenliste';
import Kontakt from './Kontakt';
import NachDerGeburt from './NachDerGeburt';
import UeberUns from './UeberUns';
import VorDerGeburt from './VorDerGeburt';
import WaehrendDerGeburt from './WaehrendDerGeburt';

/**
 * EINE Quelle fuer Pop-up und Unterseite. src/components/Popups.tsx und
 * src/components/Unterseite.tsx holen den Inhalt beide hier ab – ein geaendertes
 * Pop-up aendert dadurch automatisch die Unterseite.
 */
export const INHALTE: Record<ThemaSlug, ComponentType<InhaltProps>> = {
  'vor-der-geburt': VorDerGeburt,
  'waehrend-der-geburt': WaehrendDerGeburt,
  'nach-der-geburt': NachDerGeburt,
  faq: HaeufigeFragen,
  hebammenliste: Hebammenliste,
  bewerbung: Bewerbung,
  'ueber-uns': UeberUns,
  kontakt: Kontakt,
};
