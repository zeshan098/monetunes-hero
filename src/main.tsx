import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-500.css';
import '@fontsource/inter/latin-600.css';
import '@fontsource/inter/latin-700.css';
import '@fontsource/inter/latin-800.css';
import './styles/index.css';
import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import { BrowserRouter } from 'react-router-dom';
import { App } from './App';
import { MotionProvider } from './motion/MotionProvider';
import { ROUTER_FUTURE } from './routerFuture';

const container = document.getElementById('root');
if (!container) throw new Error('Missing #root element in index.html');

const app = (
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter future={ROUTER_FUTURE}>
        <MotionProvider>
          <App />
        </MotionProvider>
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>
);

if (import.meta.env.DEV) {
  createRoot(container).render(app);
} else {
  hydrateRoot(container, app);
}
