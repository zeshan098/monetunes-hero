import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { HelmetProvider, type HelmetServerState } from 'react-helmet-async';
import { StaticRouter } from 'react-router-dom/server';
import { App } from './App';
import { MotionProvider } from './motion/MotionProvider';
import { ROUTER_FUTURE } from './routerFuture';

export { PRERENDER_PAGES } from './config/seo';
export { SITE } from './config/site';

export const NOT_FOUND_PATH = '/404';

export type RenderedPage = { html: string; head: string };

export function render(url: string): RenderedPage {
  const helmetContext: { helmet?: HelmetServerState } = {};
  const html = renderToString(
    <StrictMode>
      <HelmetProvider context={helmetContext}>
        <StaticRouter location={url} future={ROUTER_FUTURE}>
          <MotionProvider>
            <App />
          </MotionProvider>
        </StaticRouter>
      </HelmetProvider>
    </StrictMode>,
  );

  const { helmet } = helmetContext;
  if (!helmet) throw new Error(`No head tags were collected while rendering ${url}`);
  // Helmet sets the title through document.title, so the title tag does not need its
  // data-rh marker; dropping it keeps the HTML greppable as a plain <title>.
  const title = helmet.title.toString().replace('<title data-rh="true">', '<title>');
  const head = [title, helmet.meta.toString(), helmet.link.toString()].join('\n    ');
  return { html, head };
}
