export type PageMeta = {
  path: string;
  title: string;
  description: string;
};

export const PAGES = {
  home: {
    path: '/',
    title: 'Monetunes | Collect Every Royalty You’re Owed',
    description:
      'Find royalties you’re owed. Monetunes scans 200+ collection societies to find black box royalties that belong to you. Keep 100% ownership. No subscription. No upfront fee.',
  },
  pricing: {
    path: '/pricing',
    title: 'Pricing: Commission-Based Royalty Recovery | Monetunes',
    description:
      'No subscription and no upfront fee. Monetunes only earns a commission on the royalties we recover for you from 200+ collection societies.',
  },
  blog: {
    path: '/blog',
    title: 'Blog | Monetunes',
    description:
      'Insights and updates on black box royalties, collection societies and getting paid for your music, from the Monetunes team.',
  },
} as const satisfies Record<string, PageMeta>;

export const PRERENDER_PAGES: readonly PageMeta[] = Object.values(PAGES);

export const NOT_FOUND_PAGE = {
  title: 'Page not found | Monetunes',
  description: 'This page doesn’t exist. Head back to Monetunes to find royalties you’re owed.',
} as const;
