import { Pause, Play } from 'lucide-react';
import { useState } from 'react';
import { STRIP_SOCIETIES } from '@/config/societies';

function LogoRow({ decorative }: { decorative: boolean }) {
  return (
    <ul
      aria-label={decorative ? undefined : 'Collection societies we reconcile with'}
      aria-hidden={decorative || undefined}
      className="flex shrink-0 items-center"
    >
      {STRIP_SOCIETIES.map((society) => (
        <li key={society.name} className="flex h-14 shrink-0 items-center justify-center px-6 md:h-20 md:px-9">
          <img
            src={society.src}
            alt={decorative ? '' : `${society.name} logo`}
            width={society.width}
            height={society.height}
            loading="lazy"
            decoding="async"
            className="h-7 w-auto max-w-[96px] object-contain opacity-70 transition-opacity duration-150 hover:opacity-100 md:h-9 md:max-w-[124px]"
          />
        </li>
      ))}
    </ul>
  );
}

export function SocietyStrip({ className = '' }: { className?: string }) {
  const [paused, setPaused] = useState(false);

  return (
    <div className={`shrink-0 overflow-hidden border-t border-fg-primary/[0.08] pb-10 pt-7 md:pb-16 ${className}`}>
      <div className="relative mb-4">
        <p className="pr-7 text-[11px] font-medium uppercase tracking-[0.2em] text-fg-secondary">
          We reconcile across 200+ societies
        </p>
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-label={paused ? 'Play logo carousel' : 'Pause logo carousel'}
          className="absolute right-0 top-1/2 inline-flex size-6 -translate-y-1/2 items-center justify-center rounded text-fg-muted transition-colors hover:text-fg-primary motion-reduce:hidden"
        >
          {paused ? <Play className="size-3" aria-hidden="true" /> : <Pause className="size-3" aria-hidden="true" />}
        </button>
      </div>
      <div className="group relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-canvas md:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-canvas md:w-32" />
        <div
          className="flex w-max motion-safe:animate-marquee group-hover:[animation-play-state:paused]"
          style={paused ? { animationPlayState: 'paused' } : undefined}
        >
          <LogoRow decorative={false} />
          <LogoRow decorative />
        </div>
      </div>
    </div>
  );
}
