import * as NavigationMenu from '@radix-ui/react-navigation-menu';
import { ChevronDown } from 'lucide-react';
import { CALCULATOR_LINK, MAIN_NAV, type NavLink } from '@/config/navigation';
import { SmartLink } from '../ui/SmartLink';

const NAV_LINK =
  'flex items-center gap-1 rounded px-3 py-2 text-sm font-medium text-fg-secondary transition-colors duration-150 hover:text-fg-primary data-[state=open]:text-fg-primary';

function MenuLink({ link, className }: { link: NavLink; className: string }) {
  return (
    <NavigationMenu.Link asChild>
      <SmartLink href={link.href} className={className}>
        {link.label}
      </SmartLink>
    </NavigationMenu.Link>
  );
}

export function DesktopNav() {
  return (
    <NavigationMenu.Root aria-label="Main" className="relative hidden lg:block">
      <NavigationMenu.List className="flex flex-nowrap items-center gap-1 whitespace-nowrap">
        {MAIN_NAV.map((item) =>
          item.kind === 'link' ? (
            <NavigationMenu.Item key={item.label}>
              <MenuLink link={item} className={NAV_LINK} />
            </NavigationMenu.Item>
          ) : (
            <NavigationMenu.Item key={item.label} className="relative">
              <NavigationMenu.Trigger className={`group ${NAV_LINK}`}>
                {item.label}
                <ChevronDown
                  aria-hidden="true"
                  className="size-3.5 transition-transform duration-200 group-data-[state=open]:rotate-180"
                />
              </NavigationMenu.Trigger>
              <NavigationMenu.Content className="absolute left-0 top-full mt-2 w-[440px] rounded-lg border border-fg-primary/[0.12] bg-surface-2 p-2 shadow-2xl motion-safe:animate-fade-in">
                <ul className="grid grid-cols-2 gap-0.5">
                  {item.items.map((link) => (
                    <li key={link.href}>
                      <MenuLink
                        link={link}
                        className="block rounded px-3 py-3 text-sm font-medium text-fg-primary transition-colors duration-150 hover:bg-fg-primary/[0.06]"
                      />
                    </li>
                  ))}
                </ul>
              </NavigationMenu.Content>
            </NavigationMenu.Item>
          ),
        )}
        <NavigationMenu.Item>
          <MenuLink
            link={CALCULATOR_LINK}
            className="ml-1 block rounded border border-accent-brand/[0.18] bg-accent-brand/[0.06] px-2.5 py-1 text-sm font-semibold text-accent-brand-text transition-colors duration-150 hover:bg-accent-brand/10"
          />
        </NavigationMenu.Item>
      </NavigationMenu.List>
    </NavigationMenu.Root>
  );
}
