import { SITE } from './site';

export type NavLink = {
  label: string;
  href: string;
};

export type NavItem =
  | ({ kind: 'link' } & NavLink)
  | { kind: 'menu'; label: string; items: readonly NavLink[] };

const live = (path: string): string => `${SITE.liveSiteUrl}${path}`;

export const USE_CASES: readonly NavLink[] = [
  { label: 'For Booking Agencies', href: live('/for/booking-agencies') },
  { label: 'For Management Agencies', href: live('/for/management-agencies') },
  { label: 'For Songwriters', href: live('/for/songwriters') },
  { label: 'For Record Labels', href: live('/for/record-labels') },
  { label: 'For Producers', href: live('/for/producers') },
  { label: 'For Artists', href: live('/for/artists') },
];

export const MAIN_NAV: readonly NavItem[] = [
  { kind: 'link', label: 'Pricing', href: '/pricing' },
  { kind: 'link', label: 'Partners', href: live('/partners') },
  { kind: 'link', label: 'How it works', href: live('/how-it-works') },
  { kind: 'menu', label: 'Use Cases', items: USE_CASES },
  { kind: 'link', label: 'Blog', href: '/blog' },
];

export const CALCULATOR_LINK: NavLink = {
  label: 'Free Royalty Calculator',
  href: live('/free-royalty-calculator'),
};

export const AUTH_LINKS = {
  signIn: { label: 'Sign in', href: `${SITE.appUrl}/login` },
  signUp: { label: 'Sign up', href: `${SITE.appUrl}/signup` },
} as const satisfies Record<string, NavLink>;
