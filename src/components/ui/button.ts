export type ButtonVariant = 'primary' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

const BASE =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded transition-colors duration-150 disabled:pointer-events-none disabled:opacity-50';

const VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bg-accent-brand font-semibold text-white hover:bg-accent-brand-press',
  outline:
    'border border-fg-primary/[0.22] font-semibold text-fg-primary hover:border-fg-primary/40 hover:bg-fg-primary/[0.04]',
  ghost: 'font-normal text-fg-muted hover:bg-fg-primary/[0.06] hover:text-fg-primary',
};

const SIZES: Record<ButtonSize, string> = {
  sm: 'h-9 px-3 text-[13px] sm:px-3.5',
  md: 'h-11 px-4 text-[15px]',
  lg: 'h-12 px-7 text-sm',
};

/** `extra` must not set height, padding or font size; pick a size instead. */
export function buttonClasses(variant: ButtonVariant, size: ButtonSize, extra = ''): string {
  return `${BASE} ${VARIANTS[variant]} ${SIZES[size]} ${extra}`.trim();
}
