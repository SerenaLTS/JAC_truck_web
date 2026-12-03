import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import '../app/globals.css';

const pages = {
  '': () => import('../app/page'),
  models: () => import('../app/models/page'),
  assurance: () => import('../app/assurance/page'),
  about: () => import('../app/about/page'),
  contact: () => import('../app/contact/page'),
  privacy: () => import('../app/privacy/page'),
  legal: () => import('../app/legal/page'),
  sitemap: () => import('../app/sitemap/page'),
  visual: () => import('../app/visual/page'),
};
const base = import.meta.env.BASE_URL;
const root = createRoot(document.getElementById('root')!);
const routeFor = (url: URL) => url.pathname.slice(base.length).replace(/^\/+|\/+$/g, '').replace(/index\.html$/, '');
let navigation = 0;
let renderedRoute = '';
async function navigate(url: URL, push = false) {
  const request = ++navigation;
  const route = routeFor(url);
  const loader = pages[route as keyof typeof pages];
  try {
    // Keep the current tree visible while the destination code and CSS load.
    const module = loader ? await loader() : null;
    if (request !== navigation) return;
    if (push) window.history.pushState(null, '', url);
    const Page = module?.default;
    flushSync(() => root.render(Page ? <Page key={route} /> :
      <main><h1>Page not found</h1><a href={base}>Return to JAC Trucks</a></main>));
    renderedRoute = route;
    window.dispatchEvent(new Event('locationchange'));
    if (url.hash) {
      document.getElementById(decodeURIComponent(url.hash.slice(1)))?.scrollIntoView();
    } else window.scrollTo(0, 0);
  } catch {
    // A stale deployment chunk can recover with a regular navigation.
    if (request === navigation) window.location.assign(url.href);
  }
}
function localLink(event: Event) {
  const anchor = (event.target as Element)?.closest<HTMLAnchorElement>('a[href]');
  if (!anchor || anchor.hasAttribute('download') || (anchor.target && anchor.target !== '_self')) return;
  const url = new URL(anchor.href);
  if (url.origin !== location.origin || !url.pathname.startsWith(base)) return;
  if (!(routeFor(url) in pages)) return;
  return url;
}
document.addEventListener('click', (event) => {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const url = localLink(event);
  if (!url) return;
  if (url.pathname === location.pathname && url.search === location.search && url.hash) return;
  event.preventDefault();
  void navigate(url, true);
});
// Hover and keyboard focus warm the route cache before the click.
for (const name of ['pointerover', 'focusin']) document.addEventListener(name, (event) => {
  const url = localLink(event);
  if (url) void pages[routeFor(url) as keyof typeof pages]().catch(() => {});
});
window.addEventListener('popstate', () => {
  if (routeFor(new URL(location.href)) !== renderedRoute) void navigate(new URL(location.href));
  else {
    ++navigation;
    window.dispatchEvent(new Event('locationchange'));
    if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
  }
});
void navigate(new URL(location.href));
