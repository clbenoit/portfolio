export const siteConfig = {
  title: 'Home',
  baseUrl: 'https://clbenoit.github.io/portfolio/',
  basePath: '/portfolio',
};

// Default meta description (per locale), used when a page has no specific description.
export const siteDescription: Record<Locale, string> = {
  fr: "Clément BENOIT — données complexes, automatisation et IA : outils souverains, workflows auditables et prêts pour la production, bioinformatique clinique.",
  en: "Clément BENOIT — complex data, automation and AI: sovereign tools, auditable production-ready workflows, clinical bioinformatics.",
};

export const locales = ['fr', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export const localeLabels: Record<Locale, string> = {
  fr: 'FR',
  en: 'EN',
};

export function localizedHref(href: string, lang: Locale): string {
  const base = siteConfig.basePath;
  return href.replace(base, `${base}/${lang}`);
}

export const topNav = [
  { text: 'Blog', href: '/portfolio/blog/' },
  { text: 'Projects', href: '/portfolio/projects/' },
  { text: 'Contact', href: '/portfolio/contact/' },
  { text: 'CV', href: '/portfolio/cv/' },
];

export interface SidebarSubItem {
  text: string;
  href: string;
  link?: boolean;
  items?: SidebarSubItem[];
}

export interface SidebarSection {
  text: string;
  href?: string;
  link?: boolean;
  items?: SidebarSubItem[];
}

export const sidebar: SidebarSection[] = [
  {
    text: 'Projects Overview',
    href: '/portfolio/projects/',
    link: true,
  },
  {
    text: 'CNC Collective',
    href: '/portfolio/projects/cnc-collective/',
    link: true,
    items: [
      {
        text: 'Warmess',
        href: '/portfolio/projects/warmess/',
        link: true,
        items: [
          { text: 'The problem', href: '/portfolio/projects/warmess/#probleme' },
          { text: 'The solution', href: '/portfolio/projects/warmess/#solution' },
          { text: 'The result', href: '/portfolio/projects/warmess/#resultat' },
        ],
      },
      {
        text: 'Elephant',
        href: '/portfolio/projects/elephant/',
        link: true,
        items: [
          { text: 'The problem', href: '/portfolio/projects/elephant/#probleme' },
          { text: 'The solution', href: '/portfolio/projects/elephant/#solution' },
          { text: 'The result', href: '/portfolio/projects/elephant/#resultat' },
        ],
      },
      { text: 'AI infrastructure & automation', href: '/portfolio/projects/ai/', link: true },
      { text: 'Cloud services', href: '/portfolio/projects/cloud/', link: true },
      { text: 'PoS & liquid staking (2024–2025)', href: '/portfolio/projects/pos/', link: true },
    ],
  },
  {
    text: 'Genomics Data Analysis Apps',
    items: [
      { text: 'SomaVarDB', href: '/portfolio/projects/somavardb/' },
      { text: 'GermlineVarDB', href: '/portfolio/projects/germlinevardb/' },
      { text: 'MethylDB', href: '/portfolio/projects/methyldb/' },
      { text: 'FilLT3r Shiny App', href: '/portfolio/projects/filtr3r-shiny/' },
      { text: 'LRM_Elembio', href: '/portfolio/projects/lrm-elembio/' },
    ],
  },
];
