import { Outlet } from 'react-router-dom';
import { Nav } from './nav/Nav';

export const MAIN_CONTENT_ID = 'main-content';

export function Layout() {
  return (
    <>
      <a
        href={`#${MAIN_CONTENT_ID}`}
        className="sr-only z-[70] rounded bg-fg-primary px-4 py-2 text-sm font-semibold text-canvas focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Nav />
      <main id={MAIN_CONTENT_ID} tabIndex={-1} className="focus:outline-none">
        <Outlet />
      </main>
    </>
  );
}
