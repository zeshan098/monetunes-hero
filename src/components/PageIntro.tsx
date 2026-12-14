import type { ReactNode } from 'react';

type PageIntroProps = {
  eyebrow: string;
  title: ReactNode;
  description: string;
  children?: ReactNode;
};

export function PageIntro({ eyebrow, title, description, children }: PageIntroProps) {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-24 pt-32 md:pt-40">
      <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-fg-secondary">{eyebrow}</p>
      <h1 className="mt-4 max-w-2xl text-balance text-5xl font-extrabold leading-[0.98] tracking-tight md:text-6xl md:leading-none">
        {title}
      </h1>
      <p className="mt-6 max-w-[48ch] text-base leading-relaxed text-fg-secondary md:mt-7 md:text-lg">
        {description}
      </p>
      {children}
    </section>
  );
}
