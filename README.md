# monetunes-hero

A rebuild of the [monetunes.com](https://www.monetunes.com) homepage hero, written to drop into the Monetunes codebase: React 18, TypeScript, Vite, Tailwind CSS 3, Radix UI, Framer Motion, React Router 6 and react-helmet-async, the same versions the live bundle ships.

- **Live:** https://monetunes-hero-rebuild.vercel.app
- **Repo:** https://github.com/zeshan0981/monetunes-hero

| Desktop (1440px) | Tablet (820px) | Mobile (390px) |
| --- | --- | --- |
| ![Desktop hero](docs/screenshots/desktop.png) | ![Tablet hero](docs/screenshots/tablet.png) | ![Mobile hero](docs/screenshots/mobile.png) |

## Before and after

**Desktop** matches the live site: at 1440 and 1280px every hero element (logo, nav links, heading, subtitle, input, buttons, diagram, logo strip) sits at the same position and size, measured element by element in a headless browser.

![Live site and rebuild at 1440px](docs/screenshots/before-after-1440.png)

**Tablet** fixes the live layout, where the headline breaks over four lines in a narrow column and the diagram shrinks into the corner. Here the copy runs full width with the headline on two lines and the search on one row, and the diagram sits centred below it at a readable size with clearly visible lines.

![Live site and rebuild at 820px](docs/screenshots/before-after-820.png)

**Mobile** brings back a compact diagram under the buttons, so phones also see the societies flowing into Monetunes, and removes the large empty gaps above the headline and below the buttons.

![Live site and rebuild at 390px](docs/screenshots/before-after-390.png)

## Lighthouse

[PageSpeed Insights report](https://pagespeed.web.dev/analysis/https-monetunes-hero-rebuild-vercel-app/oai6u6rrsoi2tpwjonk4s9?form_factor=mobile), mobile, run on Google's servers on 14 December 2026: **Performance 100, Accessibility 100, Best Practices 100, SEO 100** (First Contentful Paint 1.4 s, Largest Contentful Paint 1.4 s, Total Blocking Time 0 ms, Cumulative Layout Shift 0).

Lighthouse 13.8 CLI against the production URL, default mobile settings (simulated slow 4G, 4x CPU slowdown), same day:

| Page | Performance | Accessibility | Best Practices | SEO |
| --- | --- | --- | --- | --- |
| `/` mobile (3 runs) | 99, 100, 100 | 100 | 100 | 100 |
| `/` desktop | 100 | 100 | 100 | 100 |

Mobile `/`: First Contentful Paint 0.9 s and Largest Contentful Paint 0.9 s (the headline text) in every run, Total Blocking Time 80–100 ms, Cumulative Layout Shift 0.

## SEO proof

Open `view-source:https://monetunes-hero-rebuild.vercel.app/pricing`. The title, description, canonical and Open Graph/Twitter tags for the pricing page are in the HTML the server sends, before any JavaScript runs.

```sh
$ curl -s https://monetunes-hero-rebuild.vercel.app/pricing | grep "<title>"
    <title>Pricing: Commission-Based Royalty Recovery | Monetunes</title>
```

On monetunes.com today the same request returns the homepage title, because every route is served the same `index.html` and the tags are only swapped in the browser.

How it works:

1. `vite build` builds the client as usual.
2. `vite build --ssr src/entry-server.tsx` builds a server copy of the same app.
3. `scripts/prerender.js` (about 60 lines) renders each route once with `react-dom/server`, collects its tags from react-helmet-async and writes `dist/<route>/index.html`. It also writes `404.html`, `sitemap.xml` and `robots.txt`, and preloads the two fonts the first paint needs.
4. In the browser, `hydrateRoot` attaches to that HTML instead of rendering from an empty page.

Routes and their tags live in one typed file, `src/config/seo.ts`. A test (`src/entry-server.test.tsx`) renders every route and checks its title, description, canonical, `og:url` and Twitter tags.

## What I'd fix first on monetunes.com

Measured on the live homepage on 14 December 2026 with Lighthouse and [PageSpeed Insights](https://pagespeed.web.dev/analysis/https-www-monetunes-com/adk4ebxnk8k0skx5az6lxi?form_factor=mobile) (mobile). Lab scores move a little between runs.

1. **Every marketing page shares the homepage title and share preview.**
   - **Evidence:** the ~150 pages in `sitemap-pages.xml` (pricing, every blog post, use-case pages) all send Google and link previews the homepage title and description.
   - **Fix:** prerender each page's own tags at build time, as this demo does: open `view-source:https://monetunes-hero-rebuild.vercel.app/pricing`.

2. **The homepage is heavy and slower than it should be on phones.**
   - **Evidence:** it downloads 6.4 MB, mostly full-size artist photos (one 3644px JPEG alone is 2.1 MB) and 1080px logo PNGs; Lighthouse Performance ranges from 72 to 86 between runs, with the main content appearing at up to 3.1 s, about 1 MB of possible image savings and ~370 KB of JavaScript the page never uses.
   - **Fix:** request images from Contentful at the size they're shown and as WebP (its image URLs take `?w=` and `fm=webp`), use SVG or small WebP logos, and split out unused code, aiming for the main content under 1.5 s on every run.

3. **Third-party scripts block the main thread.**
   - **Evidence:** Intercom, Google Tag Manager and the accessibility widget block the main thread for about 400 ms while the page loads.
   - **Fix:** load them after the page is interactive, still waiting for cookie consent where it applies.

4. **The hero breaks on tablet and phone.**
   - **Evidence:** on tablet the headline wraps over four lines, the diagram floats in a corner and the accessibility button sits over the text; on phones the diagram is hidden.
   - **Fix:** done in this demo; see [Before and after](#before-and-after).

5. **Quick wins.**
   - **Evidence:** a failing request (403) logs a console error on every load, one link just says "Learn more" (SEO 92), and ~200 KB of files have no cache headers, so they're downloaded again on every visit.
   - **Fix:** remove or repair the failing request, give the link descriptive text (SEO 92 → 100), and cache static files for a year, as this demo's `vercel.json` does.

## Run it

Node 22.12 or newer.

```sh
npm install
npm run dev        # dev server on http://localhost:5173
npm run build      # type check, client build, server build, prerender into dist/
npm run preview    # serve dist/ on http://localhost:4173 the way Vercel does
npm test           # unit, component and prerender tests
npm run lint
npm run typecheck
```

## What's in the hero

- **Nav.** Desktop links with a Radix navigation menu for Use Cases. Below 1024px the links move into a Radix dialog: focus stays inside it, Escape closes it and focus returns to the menu button. The header turns solid with a blur once you scroll.
- **Search.** A real form with a screen-reader label. Enter submits. Empty input shows a short inline hint. Spotify artist links and `spotify:artist:` URIs are told apart from plain names, and other Spotify links (tracks, albums) get a hint. A valid search shows "Searching for …" with a "Demo · nothing is sent" tag; there is no backend.
- **Hub diagram.** Inline SVG using the live diagram's geometry. The lines draw in once, red pulses travel from each society into the tile and ring it as they land, and the nodes float a few pixels. Below desktop size it sits under the copy, with heavier lines so the flow stays visible when small. It is `aria-hidden`; the logo strip below carries the text alternatives.
- **Logo strip.** Every logo is transparent, one grey and one height. Scrolls slowly, pauses on hover, and has a pause button so keyboard and screen-reader users can stop it too.
- **Reduced motion.** With `prefers-reduced-motion` nothing moves and everything is fully visible from the first frame.

Performance choices:

- The heading is never animated, so the main paint is not delayed. Only the subtitle, form, demo row and strip fade up.
- The line draw-in runs in CSS, so it starts at first paint without waiting for JavaScript.
- Framer Motion runs through `LazyMotion` with `domAnimation` loaded as a separate chunk after hydration.
- Inter is self-hosted with `@fontsource/inter` (no Google Fonts). A fallback face scaled to Inter's measurements means the font swap doesn't move anything.
- The logo is a 5 KB inline SVG traced from the live site's 1920px PNG. Strip logos are trimmed WebP files at one height with their real width and height set, about 33 KB for all twelve; a test checks each file against its declared size.
- `vercel.json` caches hashed assets for a year and sets a Content Security Policy and other security headers.

## Dropping this into your codebase

The components and config map one-to-one onto the stack monetunes.com already runs.

| Here | What it is | In your codebase |
| --- | --- | --- |
| `src/components/nav/` (`Nav`, `DesktopNav`, `MobileMenu`, `NavParts`) | Header, Use Cases menu, mobile menu | Replaces the current header component |
| `src/components/hero/` (`Hero`, `SearchForm`, `HubDiagram`, `SocietyStrip`) | The hero and its parts | Drop in as-is |
| `src/components/brand/` | Logo and mark as inline SVG paths | Replaces `monetunes-logo.png` and `favicon-512.png` in the header and diagram |
| `src/components/ui/button.ts`, `SmartLink.tsx` | Button classes; one link that picks React Router or `<a>` | Map onto your existing shadcn `Button` if you prefer |
| `src/components/BookDemoDialog.tsx` | Placeholder dialog | Swap for your existing demo booking modal |
| `src/components/Seo.tsx` | Title, description, canonical, OG and Twitter tags per page | Use on every page instead of the shared defaults in `index.html` |
| `src/config/navigation.ts` | Nav links, Use Cases, calculator, sign in/up | Change the `liveSiteUrl` links to your internal routes |
| `src/config/societies.ts` | Diagram nodes and strip logos | Add or reorder societies here; no JSX changes |
| `src/config/seo.ts`, `src/config/site.ts` | Page titles and descriptions; site URL | Set `SITE.url` to `https://www.monetunes.com` |
| `src/lib/parseArtistQuery.ts` | Spotify link vs name parser, with tests | Reuse in the real search |
| `src/motion/MotionProvider.tsx` | `LazyMotion` wrapper | Wrap your app once, inside the router |
| `src/entry-server.tsx`, `scripts/prerender.js` | Build-time prerender | Add your routes to `PAGES` in `seo.ts`; no framework change |
| `tailwind.config.ts`, `src/styles/index.css` | Colour tokens and Inter setup | Same CSS variable names as your site (`--bg-canvas`, `--fg-primary`, `--accent-brand`, …), so existing classes keep working |

Two additions to your tokens: `--accent-brand-text` (see below) and the `Inter Fallback` font face.

## Differences from the live site, and why

- **Tablet and mobile layout.** Desktop matches the live site; below 1024px the layout is reworked as described in [Before and after](#before-and-after).
- **Logo strip.** The live strip shows logos at different sizes, and AACIMH as a solid block. Here every logo is trimmed, transparent, one grey and one height; AACIMH's filled square is drawn as an outline to match the line style of the others. The two widest wordmarks (AKM, Albautor) are capped in width so they don't dominate.
- **"Free Royalty Calculator" red is slightly lighter.** The live red on the dark header is about 3.8:1 contrast, below the 4.5:1 WCAG AA minimum for 14px text. This uses `--accent-brand-text` (about 5:1) for small red text only. Large red text such as "owed" keeps the exact brand red.
- **Right-hand middle node is JASRAC, not SESAC.** The brief lists SESAC, but the live diagram shows JASRAC, so the rebuild matches the live site. To switch, change one entry in `src/config/societies.ts` and add the logo.
- **Glowing tile border.** The brief asks for a glowing red border. The live tile only shows a ring while a pulse lands, so a soft static glow and ring were added; the landing rings still play on top.
- **Logo strip pause button.** Added so the moving strip can be stopped without a mouse (WCAG 2.2.2). It is hidden when reduced motion is on, because the strip doesn't move then.
- **"Book a demo"** opens a small placeholder dialog instead of the booking calendar.
- **Partners, How it works, Use Cases and the calculator** link to the pages on monetunes.com; Pricing and Blog are local placeholder pages for the SEO demo.
