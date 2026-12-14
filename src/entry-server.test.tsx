import { describe, expect, it } from 'vitest';
import { NOT_FOUND_PAGE, PAGES } from './config/seo';
import { absoluteUrl } from './config/site';
import { NOT_FOUND_PATH, render } from './entry-server';

const HEADINGS: Record<keyof typeof PAGES, string> = {
  home: 'Find royalties you’re',
  pricing: 'We win when you',
  blog: 'Insights',
};

describe.each(Object.entries(PAGES))('prerendered %s page', (name, page) => {
  const { head, html } = render(page.path);
  const url = absoluteUrl(page.path);

  it('sets its own title and description', () => {
    expect(head).toContain(`<title data-rh="true">${page.title}</title>`);
    expect(head).toContain(`name="description" content="${page.description}"`);
  });

  it('points canonical, og:url and preview tags at its own URL', () => {
    expect(head).toContain(`rel="canonical" href="${url}"`);
    expect(head).toContain(`property="og:url" content="${url}"`);
    expect(head).toContain(`property="og:title" content="${page.title}"`);
    expect(head).toContain(`name="twitter:title" content="${page.title}"`);
    expect(head).toContain('name="twitter:card" content="summary_large_image"');
  });

  it('renders its heading into the HTML', () => {
    expect(html).toContain(HEADINGS[name as keyof typeof PAGES]);
  });
});

describe('prerendered 404 page', () => {
  const { head } = render(NOT_FOUND_PATH);

  it('is noindex and has no canonical', () => {
    expect(head).toContain(`<title data-rh="true">${NOT_FOUND_PAGE.title}</title>`);
    expect(head).toContain('name="robots" content="noindex"');
    expect(head).not.toContain('rel="canonical"');
  });
});
