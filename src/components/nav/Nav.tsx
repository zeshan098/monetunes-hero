import { AUTH_LINKS } from '@/config/navigation';
import { useScrolledPast } from '@/hooks/useScrolledPast';
import { BookDemoDialog } from '../BookDemoDialog';
import { buttonClasses } from '../ui/button';
import { DesktopNav } from './DesktopNav';
import { MobileMenu } from './MobileMenu';
import { HomeLink, SignUpOutline } from './NavParts';

const SCROLLED_OFFSET_PX = 8;

export function Nav() {
  const scrolled = useScrolledPast(SCROLLED_OFFSET_PX);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled
          ? 'border-fg-primary/[0.12] bg-canvas/85 backdrop-blur-[8px]'
          : 'border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl flex-nowrap items-center gap-4 px-6 md:gap-6">
        <HomeLink />
        <DesktopNav />
        <div className="ml-auto flex items-center">
          <div className="hidden items-center lg:flex">
            <BookDemoDialog
              trigger={
                <button type="button" className={buttonClasses('primary', 'sm')}>
                  Book a demo
                </button>
              }
            />
            <span aria-hidden="true" className="mx-[11px] h-9 w-px bg-fg-primary/[0.12]" />
            <a href={AUTH_LINKS.signIn.href} className={buttonClasses('ghost', 'sm')}>
              {AUTH_LINKS.signIn.label}
            </a>
            <a href={AUTH_LINKS.signUp.href} className={buttonClasses('ghost', 'sm')}>
              {AUTH_LINKS.signUp.label}
            </a>
          </div>
          <div className="flex items-center gap-2 lg:hidden">
            <SignUpOutline />
            <MobileMenu />
          </div>
        </div>
      </div>
    </header>
  );
}
