import * as Collapsible from '@radix-ui/react-collapsible';
import * as Dialog from '@radix-ui/react-dialog';
import { ChevronDown, X } from 'lucide-react';
import { AUTH_LINKS, CALCULATOR_LINK, MAIN_NAV, type NavLink } from '@/config/navigation';
import { BookDemoDialog } from '../BookDemoDialog';
import { buttonClasses } from '../ui/button';
import { SmartLink } from '../ui/SmartLink';
import { HomeLink, SignUpOutline } from './NavParts';

const ROW =
  'flex h-12 w-full items-center rounded px-4 text-[15px] font-medium text-fg-secondary transition-colors duration-150 hover:bg-fg-primary/[0.04] hover:text-fg-primary';

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M11 6.5h10M4 12h17M4 17.5h8" />
    </svg>
  );
}

function CloseOnNavigate({ link, className }: { link: NavLink; className: string }) {
  return (
    <Dialog.Close asChild>
      <SmartLink href={link.href} className={className}>
        {link.label}
      </SmartLink>
    </Dialog.Close>
  );
}

const ICON_BUTTON =
  '-mx-1.5 inline-flex size-10 items-center justify-center rounded text-fg-secondary transition-colors duration-150 hover:text-fg-primary';

export function MobileMenu() {
  return (
    <Dialog.Root>
      <Dialog.Trigger aria-label="Open menu" className={ICON_BUTTON}>
        <MenuIcon />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-canvas motion-safe:animate-fade-in lg:hidden"
        >
          <Dialog.Title className="sr-only">Menu</Dialog.Title>
          <div className="mx-auto flex h-16 w-full max-w-7xl shrink-0 items-center gap-4 px-6">
            <Dialog.Close asChild>
              <HomeLink />
            </Dialog.Close>
            <div className="ml-auto flex items-center gap-2">
              <SignUpOutline />
              <Dialog.Close aria-label="Close menu" className={ICON_BUTTON}>
                <X className="size-6" aria-hidden="true" />
              </Dialog.Close>
            </div>
          </div>

          <nav aria-label="Mobile" className="px-4 pt-3.5">
            <ul>
              {MAIN_NAV.map((item) => (
                <li key={item.label}>
                  {item.kind === 'link' ? (
                    <CloseOnNavigate link={item} className={ROW} />
                  ) : (
                    <Collapsible.Root>
                      <Collapsible.Trigger className={`group justify-between ${ROW}`}>
                        {item.label}
                        <ChevronDown
                          aria-hidden="true"
                          className="size-4 transition-transform duration-200 group-data-[state=open]:rotate-180"
                        />
                      </Collapsible.Trigger>
                      <Collapsible.Content>
                        <ul className="pb-2">
                          {item.items.map((link) => (
                            <li key={link.href}>
                              <CloseOnNavigate
                                link={link}
                                className="flex h-10 items-center rounded pl-8 pr-4 text-sm text-fg-secondary transition-colors duration-150 hover:text-fg-primary"
                              />
                            </li>
                          ))}
                        </ul>
                      </Collapsible.Content>
                    </Collapsible.Root>
                  )}
                </li>
              ))}
            </ul>
            <CloseOnNavigate
              link={CALCULATOR_LINK}
              className="mt-3 flex h-[46px] items-center rounded border border-accent-brand/[0.18] bg-accent-brand/[0.06] px-4 text-[15px] font-semibold text-accent-brand-text"
            />
          </nav>

          <div className="mt-4 border-t border-fg-primary/[0.12] px-4 pb-8 pt-4">
            <BookDemoDialog
              trigger={
                <button type="button" className={buttonClasses('primary', 'md', 'w-full')}>
                  Book a demo
                </button>
              }
            />
            <div className="mt-2 grid grid-cols-2 gap-2">
              <a href={AUTH_LINKS.signIn.href} className={buttonClasses('outline', 'md')}>
                {AUTH_LINKS.signIn.label}
              </a>
              <a href={AUTH_LINKS.signUp.href} className={buttonClasses('outline', 'md')}>
                {AUTH_LINKS.signUp.label}
              </a>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
