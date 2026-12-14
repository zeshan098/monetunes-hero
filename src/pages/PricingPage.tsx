import { Link } from 'react-router-dom';
import { PageIntro } from '@/components/PageIntro';
import { Seo } from '@/components/Seo';
import { buttonClasses } from '@/components/ui/button';
import { PAGES } from '@/config/seo';

const PRICING_POINTS = [
  { title: 'No subscription', body: 'You never pay a monthly fee to have your catalogue checked.' },
  { title: 'No upfront fee', body: 'The scan across 200+ collection societies is free.' },
  { title: 'Keep 100% ownership', body: 'We take a commission only on royalties we actually recover.' },
] as const;

export function PricingPage() {
  return (
    <>
      <Seo {...PAGES.pricing} />
      <PageIntro
        eyebrow="Pricing"
        title={
          <>
            We win when you <span className="text-accent-brand">win</span>.
          </>
        }
        description={PAGES.pricing.description}
      >
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {PRICING_POINTS.map((point) => (
            <li key={point.title} className="rounded-lg border border-fg-primary/10 bg-surface-1 p-6">
              <h2 className="text-lg font-semibold">{point.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-fg-secondary">{point.body}</p>
            </li>
          ))}
        </ul>
        <Link to="/" className={buttonClasses('primary', 'lg', 'mt-10')}>
          Find my royalties
        </Link>
      </PageIntro>
    </>
  );
}
