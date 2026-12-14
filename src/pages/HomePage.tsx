import { Hero } from '@/components/hero/Hero';
import { Seo } from '@/components/Seo';
import { PAGES } from '@/config/seo';

export function HomePage() {
  return (
    <>
      <Seo {...PAGES.home} />
      <Hero />
    </>
  );
}
