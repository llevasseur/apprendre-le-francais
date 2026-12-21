export const themes = ['noel', 'travail', 'voyage'] as const;

export type Theme = (typeof themes)[number];

export type SectionId = 'pronoms' | 'verbes' | 'adverbes' | Theme;

export type Section = {
  id: SectionId;
  path: string;
  /** French label, used as the page heading and on the home card. */
  fr: string;
  /** English label, shown under the French one. */
  en: string;
  /** Short French label for the section tabs, which are narrow on a phone. */
  tab: string;
  /** Keeps its own tab in the phone's bottom bar. The rest are one tap away under "Plus". */
  pinned?: true;
};

// The one list the section tabs, the home page and the stub routes read.
export const sections: readonly Section[] = [
  { id: 'pronoms', path: '/pronoms', fr: 'Pronoms', en: 'Pronouns', tab: 'Pronoms', pinned: true },
  { id: 'verbes', path: '/verbes', fr: 'Verbes', en: 'Verbs', tab: 'Verbes', pinned: true },
  {
    id: 'adverbes',
    path: '/adverbes',
    fr: 'Adverbes',
    en: 'When, where, how and how much',
    tab: 'Adverbes',
    pinned: true,
  },
  { id: 'noel', path: '/mots/noel', fr: 'Noël', en: 'Christmas with the family', tab: 'Noël' },
  { id: 'travail', path: '/mots/travail', fr: 'Moi et le travail', en: 'Me and my work', tab: 'Travail' },
  { id: 'voyage', path: '/mots/voyage', fr: 'Voyage', en: 'Travel in a small town', tab: 'Voyage' },
];

export function isTheme(value: string): value is Theme {
  return (themes as readonly string[]).includes(value);
}

export function sectionById(id: SectionId): Section {
  const section = sections.find((candidate) => candidate.id === id);
  if (!section) {
    throw new Error(`Unknown section: ${id}`);
  }
  return section;
}

export function pageTitle(label: string): string {
  return `${label} · Apprendre le français`;
}
