import { createRoot } from 'react-dom/client';
import { lazy, Suspense } from 'react';
import '../app/globals.css';

const pages = {
  '': lazy(() => import('../app/page')),
  models: lazy(() => import('../app/models/page')),
  assurance: lazy(() => import('../app/assurance/page')),
  about: lazy(() => import('../app/about/page')),
  contact: lazy(() => import('../app/contact/page')),
  privacy: lazy(() => import('../app/privacy/page')),
  legal: lazy(() => import('../app/legal/page')),
  sitemap: lazy(() => import('../app/sitemap/page')),
  visual: lazy(() => import('../app/visual/page')),
};
const base = import.meta.env.BASE_URL;
const route = window.location.pathname.slice(base.length).replace(/^\/+|\/+$/g, '').replace(/index\.html$/, '');
const Page = pages[route as keyof typeof pages];
createRoot(document.getElementById('root')!).render(
  Page ? <Suspense fallback={<p role="status">Loading…</p>}><Page /></Suspense> :
    <main><h1>Page not found</h1><a href={base}>Return to JAC Trucks</a></main>,
);
