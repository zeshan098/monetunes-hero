import { forwardRef, type AnchorHTMLAttributes } from 'react';
import { Link } from 'react-router-dom';

type SmartLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & { href: string };

export const SmartLink = forwardRef<HTMLAnchorElement, SmartLinkProps>(function SmartLink(
  { href, ...props },
  ref,
) {
  if (href.startsWith('/')) return <Link ref={ref} to={href} {...props} />;
  return <a ref={ref} href={href} {...props} />;
});
