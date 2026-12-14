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
  const head = [helmet.title, helmet.meta, helmet.link].map((tags) => tags.toString()).join('\n    ');
  return { html, head };
}
