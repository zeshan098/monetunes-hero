export const HEAD_PLACEHOLDER = '<!--app-head-->';
export const HTML_PLACEHOLDER = '<!--app-html-->';

/** Fills the built index.html; replacer functions keep "$&" or "$'" in page copy literal. */
export function fillTemplate(template, { head, html }) {
  if (!template.includes(HEAD_PLACEHOLDER) || !template.includes(HTML_PLACEHOLDER)) {
    throw new Error(`Template is missing the ${HEAD_PLACEHOLDER} or ${HTML_PLACEHOLDER} placeholder`);
  }
  return template.replace(HEAD_PLACEHOLDER, () => head).replace(HTML_PLACEHOLDER, () => html);
}
