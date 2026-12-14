import { forwardRef, type AnchorHTMLAttributes } from 'react';
import { Link } from 'react-router-dom';
import { AUTH_LINKS } from '@/config/navigation';
import { Logo } from '../brand/Logo';

type AnchorProps = AnchorHTMLAttributes<HTMLAnchorElement>;

export const HomeLink = forwardRef<HTMLAnchorElement, AnchorProps>(function HomeLink(props, ref) {
  return (
    <Link ref={ref} to="/" aria-label="Monetunes home" className="flex shrink-0 items-center rounded-sm" {...props}>
      <Logo className="h-7 w-auto" />
    </Link>
  );
});

export function SignUpOutline() {
  return (
    <a
      href={AUTH_LINKS.signUp.href}
      className="inline-flex h-9 items-center rounded border border-fg-primary/20 px-3 text-sm font-semibold text-fg-primary transition-colors duration-150 hover:border-fg-primary/40"
    >
      {AUTH_LINKS.signUp.label}
    </a>
  );
}
