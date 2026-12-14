import type { Config } from 'tailwindcss';
import defaultTheme from 'tailwindcss/defaultTheme';

const token = (name: string) => `hsl(var(--${name}) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: token('bg-canvas'),
        'surface-1': token('surface-1'),
        'surface-2': token('surface-2'),
        'fg-primary': token('fg-primary'),
        'fg-secondary': token('fg-secondary'),
        'fg-muted': token('fg-muted'),
        'accent-brand': token('accent-brand'),
        'accent-brand-press': token('accent-brand-press'),
        'accent-brand-text': token('accent-brand-text'),
      },
      fontFamily: {
        sans: ['Inter', 'Inter Fallback', ...defaultTheme.fontFamily.sans],
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'none' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'line-draw': {
          from: { strokeDashoffset: '1', opacity: '0' },
          '10%': { opacity: '1' },
          to: { strokeDashoffset: '0', opacity: '1' },
        },
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        'fade-up': 'fade-up 500ms cubic-bezier(.2,.8,.2,1) both',
        'fade-in': 'fade-in 500ms cubic-bezier(.2,.8,.2,1) both',
        'line-draw': 'line-draw 900ms cubic-bezier(.65,0,.35,1) both',
      },
    },
  },
} satisfies Config;
