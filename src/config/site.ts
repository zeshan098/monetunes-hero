export const SITE = {
  name: 'Monetunes',
  url: 'https://monetunes-hero-rebuild.vercel.app',
  liveSiteUrl: 'https://www.monetunes.com',
  appUrl: 'https://app.monetunes.com',
  ogImage: {
    path: '/og.png',
    width: 1200,
    height: 630,
    alt: 'Monetunes: find royalties you’re owed across 200+ collection societies',
  },
} as const;

export function absoluteUrl(path: string): string {
  return new URL(path, SITE.url).href;
}
