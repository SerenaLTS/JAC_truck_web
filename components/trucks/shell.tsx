'use client';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X, FileText, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const fleetHref = '/contact?tab=fleet-evaluation';
export const eoiHref = '/contact?tab=eoi';
export const truckLinks = [
  ['Models', '/models'],
  ['Parts and Service', '/assurance'],
  ['About JAC Trucks', '/about'],
  ['Contact', '/contact'],
];
export function TruckShell({
  children,
  contactPanel,
  dockBeforeContact = false,
}: {
  children: React.ReactNode;
  contactPanel?: React.ReactNode;
  dockBeforeContact?: boolean;
}) {
  const path = usePathname();
  const [menu, setMenu] = useState(false);
  const [floating, setFloating] = useState(false);
  const [dockAboveFooter, setDockAboveFooter] = useState(false);
  const dockRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  const footerDockedRef = useRef(false);

  useEffect(() => {
    const dock = dockRef.current;
    const bar = barRef.current;
    if (!dock || !bar) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      // Reserve the same height in normal flow so docking never shifts content.
      if (footerDockedRef.current) {
        const footerTopNow = footerRef.current?.getBoundingClientRect().top ?? Infinity;
        if (footerTopNow > window.innerHeight + 100) {
          footerDockedRef.current = false;
          setDockAboveFooter(false);
          dock.style.removeProperty('--dock-footer-offset');
        } else {
          return;
        }
      }
      dock.style.height = `${bar.getBoundingClientRect().height}px`;
      const bottomGap =
        Number.parseFloat(
          getComputedStyle(bar).getPropertyValue('--dock-gap'),
        ) || 16;
      setFloating(
        dock.getBoundingClientRect().bottom > window.innerHeight - bottomGap,
      );
      const footerTop = footerRef.current?.getBoundingClientRect().top ?? Infinity;
      setDockAboveFooter(footerTop < window.innerHeight - bar.getBoundingClientRect().height - bottomGap);
      if (footerTop < window.innerHeight) bar.style.setProperty('--dock-gap', `${Math.max(bottomGap, window.innerHeight - footerTop + 12)}px`);
      else bar.style.setProperty('--dock-gap', `${bottomGap}px`);
      dock.style.height = `${bar.getBoundingClientRect().height}px`;
      if (footerRef.current && footerTop < window.innerHeight - bar.getBoundingClientRect().height - bottomGap) {
        const footerTopInDocument = footerTop + window.scrollY;
        const dockTopInDocument = dock.getBoundingClientRect().top + window.scrollY;
        const offset = Math.max(0, footerTopInDocument - dockTopInDocument - bar.getBoundingClientRect().height);
        dock.style.setProperty('--dock-footer-offset', `${offset}px`);
        dock.style.height = `${offset + bar.getBoundingClientRect().height}px`;
        footerDockedRef.current = true;
        setDockAboveFooter(true);
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    observer.observe(bar);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    update();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [path]);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer || !('IntersectionObserver' in window)) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches) return;
    const items = Array.from(
      footer.querySelectorAll<HTMLElement>(
        '.truck-footer-top > div, .truck-footer-bottom',
      ),
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.reveal = 'visible';
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08 },
    );
    items.forEach((item, index) => {
      if (item.getBoundingClientRect().top >= window.innerHeight) {
        item.dataset.reveal = 'pending';
        item.style.setProperty(
          '--reveal-delay',
          `${Math.min(index, 3) * 60}ms`,
        );
        observer.observe(item);
      }
    });
    return () => {
      observer.disconnect();
      items.forEach((item) => {
        delete item.dataset.reveal;
      });
    };
  }, [path]);
  return (
    <div className="truck-site">
      <a className="truck-skip" href="#main-content">
        Skip to content
      </a>
      <header className="truck-header">
        <a href="/" className="truck-logo" aria-label="JAC Trucks home">
          <img src="/images/jac-trucks-logo.png" alt="JAC Trucks" />
        </a>
        <nav
          className={`truck-nav${menu ? ' is-open' : ''}`}
          aria-label="Main navigation"
        >
          {truckLinks.map(([label, href]) => label === 'Models' ? (
            <details className="truck-model-menu" key={href}>
              <summary aria-current={path === href ? 'page' : undefined}>Models</summary>
              <div className="truck-model-options" aria-label="Models">
                <a href={href} onClick={(event) => {
                  setMenu(false);
                  event.currentTarget.closest('details')?.removeAttribute('open');
                }} aria-label="N45EV/N65EV">
                  <img src="/dropdown.png" alt="N45EV/N65EV" />
                </a>
              </div>
            </details>
          ) : (
            <a
              href={href}
              key={href}
              aria-current={path === href ? 'page' : undefined}
              onClick={() => setMenu(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <a className="btn btn-primary truck-header-cta" href={fleetHref}>
          Fleet Evaluation
        </a>
        <Button
          className="truck-menu"
          variant="ghost"
          aria-label={menu ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menu}
          onClick={() => setMenu(!menu)}
        >
          <span>{menu ? 'Close' : 'Menu'}</span>
          <span className="truck-menu-icon" aria-hidden="true">{menu ? <X /> : <Menu />}</span>
        </Button>
      </header>
      <div className={`truck-mobile-menu${menu ? ' is-open' : ''}`} aria-hidden={!menu}>
        <nav aria-label="Mobile navigation">
          {truckLinks.map(([label, href]) => (
            <a href={href} key={href} aria-current={path === href ? 'page' : undefined} onClick={() => setMenu(false)}>{label}</a>
          ))}
          <a href="/privacy" onClick={() => setMenu(false)}>Privacy</a>
          <a href="/legal" onClick={() => setMenu(false)}>Legal</a>
          <a href="/sitemap" onClick={() => setMenu(false)}>Sitemap</a>
        </nav>
      </div>
      <main id="main-content" className="truck-main">
        {children}
      </main>
      {!dockBeforeContact && contactPanel}
      <div className="truck-action-dock" ref={dockRef}>
        <nav
          ref={barRef}
          className={`truck-bottom-bar${floating ? ' is-floating' : ' is-docked'}${dockAboveFooter ? ' is-above-footer' : ''}`}
          aria-label="Quick actions"
        >
          <a className="truck-dock-invitation" href="/documents/jac-trucks-exclusive-invitation.pdf" target="_blank" rel="noopener noreferrer">
            <FileText size={17} />
            Exclusive Invitation
          </a>
          <a href={eoiHref}>
            EOI
            <ArrowUpRight size={16} />
          </a>
          <a className="btn btn-primary truck-header-cta" href={fleetHref}>
            Fleet Evaluation
          </a>
        </nav>
      </div>
      {dockBeforeContact && contactPanel}
      <footer className="truck-footer" ref={footerRef}>
        <div className="truck-footer-top">
          <div>
            <a href="/" className="truck-logo" aria-label="JAC Trucks home">
              <img src="/images/jac-trucks-logo.png" alt="JAC Trucks" />
            </a>
          </div>
          <div>
            <h2>Information</h2>
            <a href="/privacy">Privacy</a>
            <a href="/legal">Legal</a>
            <a href="/sitemap">Sitemap</a>
          </div>
          <div>
            <h2>Contact</h2>
            <a href={fleetHref}>Fleet Evaluation</a>
            <a href={eoiHref}>Expression of interest</a>
            <a href="/contact">Contact JAC Trucks</a>
          </div>
          <div>
            <h2>Social media</h2>
            <a
              className="truck-footer-linkedin"
              href="https://www.linkedin.com/company/jac-trucks-australia/home/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="JAC Trucks Australia on LinkedIn (opens in a new tab)"
              title="JAC Trucks Australia on LinkedIn"
            >
              <span aria-hidden="true">in</span>
            </a>
          </div>
        </div>
        <div className="truck-footer-bottom">
          <span>© {new Date().getFullYear()} JAC Trucks Australia</span>
          <span>Website preview</span>
        </div>
      </footer>
    </div>
  );
}
export function PageHeading({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="truck-page-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      {children && <p className="truck-lead">{children}</p>}
    </header>
  );
}
