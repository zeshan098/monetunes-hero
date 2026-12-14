import { Seo } from '@/components/Seo';
import { PAGES } from '@/config/seo';

export function HomePage() {
  return (
    <>
      <Seo {...PAGES.home} />
      <section className="mx-auto max-w-7xl px-6 pt-36">
        <h1 className="text-7xl font-extrabold tracking-tight">
          Find royalties you’re <span className="text-accent-brand">owed</span>.
        </h1>
      </section>
    </>
  );
}
