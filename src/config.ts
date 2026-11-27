export const siteConfig = {
  title: 'Home',
  baseUrl: 'https://clbenoit.github.io/portfolio/',
  basePath: '/portfolio',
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

export const sidebar = [
  {
    text: 'Projects Overview',
    href: '/portfolio/projects/',
    link: true,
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
  {
    text: 'CNC Collective',
    href: '/portfolio/projects/cnc-collective/',
    link: true,
    items: [
      { text: 'Services', href: '/portfolio/projects/cnc-collective/#services' },
      { text: 'Development platform (warmess)', href: '/portfolio/projects/cnc-collective/#plateforme' },
      { text: 'AI infrastructure & automation', href: '/portfolio/projects/cnc-collective/#infra-ia' },
      { text: 'Cloud services', href: '/portfolio/projects/cnc-collective/#cloud' },
      { text: 'PoS & liquid staking', href: '/portfolio/projects/cnc-collective/#pos' },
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
];