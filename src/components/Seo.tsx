import { Helmet } from 'react-helmet-async';
import { absoluteUrl, SITE } from '@/config/site';

type SeoProps = {
  title: string;
  description: string;
  path?: string;
  noindex?: boolean;
};

export function Seo({ title, description, path, noindex = false }: SeoProps) {
  const url = path === undefined ? undefined : absoluteUrl(path);
  const image = absoluteUrl(SITE.ogImage.path);

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {noindex ? <meta name="robots" content="noindex" /> : null}
      {url ? <link rel="canonical" href={url} /> : null}

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      {url ? <meta property="og:url" content={url} /> : null}
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content={String(SITE.ogImage.width)} />
      <meta property="og:image:height" content={String(SITE.ogImage.height)} />
      <meta property="og:image:alt" content={SITE.ogImage.alt} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content={SITE.ogImage.alt} />
    </Helmet>
  );
}
