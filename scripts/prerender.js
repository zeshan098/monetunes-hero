import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

// The fonts the first paint needs on every screen size: body copy and the headline.
const PRELOADED_FONTS = [/^inter-latin-400-normal-.+\.woff2$/, /^inter-latin-800-normal-.+\.woff2$/];

const { render, PRERENDER_PAGES, NOT_FOUND_PATH, SITE } = await import(
  pathToFileURL(path.join(ssrDir, 'entry-server.js')).href
);

async function fontPreloadTags() {
  const assets = await readdir(path.join(distDir, 'assets'));
  return PRELOADED_FONTS.map((pattern) => {
    const file = assets.find((name) => pattern.test(name));
    if (!file) throw new Error(`Font matching ${pattern} not found in dist/assets`);
    return `<link rel="preload" href="/assets/${file}" as="font" type="font/woff2" crossorigin />`;
  }).join('\n    ');
}

function outputFile(urlPath) {
  if (urlPath === NOT_FOUND_PATH) return path.join(distDir, '404.html');
  return path.join(distDir, urlPath, 'index.html');
}

async function writePage(template, preloads, urlPath) {
  const { html, head } = render(urlPath);
  const page = template
    .replace('<!--app-head-->', `${head}\n    ${preloads}`)
    .replace('<!--app-html-->', html);
  const file = outputFile(urlPath);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, page);
  console.log(`prerendered ${urlPath} -> ${path.relative(root, file)}`);
}

function sitemap(paths) {
  const urls = paths.map((urlPath) => `  <url><loc>${new URL(urlPath, SITE.url).href}</loc></url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}

const template = await readFile(path.join(distDir, 'index.html'), 'utf8');
if (!template.includes('<!--app-head-->') || !template.includes('<!--app-html-->')) {
  throw new Error('dist/index.html is missing the <!--app-head--> or <!--app-html--> placeholder');
}

const preloads = await fontPreloadTags();
const paths = PRERENDER_PAGES.map((page) => page.path);
for (const urlPath of [...paths, NOT_FOUND_PATH]) {
  await writePage(template, preloads, urlPath);
}

await writeFile(path.join(distDir, 'sitemap.xml'), sitemap(paths));
await writeFile(
  path.join(distDir, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml', SITE.url).href}\n`,
);
await rm(ssrDir, { recursive: true, force: true });
