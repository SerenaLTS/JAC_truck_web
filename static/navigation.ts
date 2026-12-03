import { useSyncExternalStore } from 'react';

const subscribe = (callback: () => void) => {
  window.addEventListener('locationchange', callback);
  return () => window.removeEventListener('locationchange', callback);
};
const snapshot = () => window.location.href;
function useLocation() {
  return new URL(useSyncExternalStore(subscribe, snapshot, () => 'https://example.com/'));
}
export function usePathname() {
  const path = useLocation().pathname;
  return path.replace(/\/$/, '') || '/';
}
export function useSearchParams() { return useLocation().searchParams; }
export function useRouter() {
  return {
    replace(href: string, options?: { scroll?: boolean }) {
      window.history.replaceState(null, '', href);
      window.dispatchEvent(new Event('locationchange'));
      if (options?.scroll !== false) window.scrollTo(0, 0);
    },
  };
}
