/** Ueberschriften-Ebene: 3 im Pop-up (unter dessen h2), 2 auf der Unterseite (unter der h1). */
export type InhaltProps = { ebene: 2 | 3 };

export const titelEbenen = (ebene: 2 | 3) =>
  ebene === 2
    ? ({ Titel: 'h2', Unter: 'h3' } as const)
    : ({ Titel: 'h3', Unter: 'h4' } as const);
