import { Link } from 'react-router-dom';
import { PageIntro } from '@/components/PageIntro';
import { Seo } from '@/components/Seo';
import { buttonClasses } from '@/components/ui/button';
import { NOT_FOUND_PAGE } from '@/config/seo';

export function NotFoundPage() {
  return (
    <>
      <Seo {...NOT_FOUND_PAGE} noindex />
      <PageIntro eyebrow="404" title="Page not found." description={NOT_FOUND_PAGE.description}>
        <Link to="/" className={buttonClasses('primary', 'lg', 'mt-10')}>
          Back to the homepage
        </Link>
      </PageIntro>
    </>
  );
}
