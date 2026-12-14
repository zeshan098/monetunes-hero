import { describe, expect, it } from 'vitest';
import { fillTemplate } from './template.js';

const TEMPLATE = '<head><!--app-head--></head><div id="root"><!--app-html--></div>';

describe('fillTemplate', () => {
  it('inserts head tags and app HTML', () => {
    expect(fillTemplate(TEMPLATE, { head: '<title>T</title>', html: '<h1>Hi</h1>' })).toBe(
      '<head><title>T</title></head><div id="root"><h1>Hi</h1></div>',
    );
  });

  it("keeps $& and $' in page copy literal", () => {
    const html = "<p>From $& to $' and $$</p>";
    expect(fillTemplate(TEMPLATE, { head: '', html })).toContain(html);
  });

  it('throws when a placeholder is missing', () => {
    expect(() => fillTemplate('<div id="root"></div>', { head: '', html: '' })).toThrow(/placeholder/);
  });
});
