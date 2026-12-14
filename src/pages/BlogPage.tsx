import { PageIntro } from '@/components/PageIntro';
import { Seo } from '@/components/Seo';
import { PAGES } from '@/config/seo';

export function BlogPage() {
  return (
    <>
      <Seo {...PAGES.blog} />
      <PageIntro
        eyebrow="Blog"
        title={
          <>
            Insights <span className="text-accent-brand">&amp;</span> updates.
          </>
        }
        description={PAGES.blog.description}
      >
        <p className="mt-12 max-w-[48ch] rounded-lg border border-dashed border-fg-primary/15 p-6 text-sm text-fg-secondary">
          Placeholder page for the SEO demo. Articles load here from the CMS in the real site.
        </p>
      </PageIntro>
    </>
  );
}
