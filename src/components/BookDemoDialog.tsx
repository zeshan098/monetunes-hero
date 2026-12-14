import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import type { ReactNode } from 'react';
import { buttonClasses } from './ui/button';

export function BookDemoDialog({ trigger }: { trigger: ReactNode }) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-black/70 motion-safe:animate-fade-in" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-[60] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-lg border border-fg-primary/10 bg-surface-2 p-6 shadow-2xl motion-safe:animate-fade-in">
          <Dialog.Title className="text-lg font-semibold text-fg-primary">Book a demo</Dialog.Title>
          <Dialog.Description className="mt-2 text-sm leading-relaxed text-fg-secondary">
            Demo build: on monetunes.com this button opens the demo booking calendar. Nothing is
            booked or sent from this page.
          </Dialog.Description>
          <div className="mt-6 flex justify-end">
            <Dialog.Close className={buttonClasses('outline', 'sm')}>Close</Dialog.Close>
          </div>
          <Dialog.Close
            aria-label="Close"
            className="absolute right-3 top-3 inline-flex size-9 items-center justify-center rounded text-fg-secondary transition-colors hover:text-fg-primary"
          >
            <X className="size-4" aria-hidden="true" />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
