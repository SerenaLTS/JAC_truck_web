'use client';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X, FileText, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const fleetHref = '/contact?tab=fleet-evaluation';
export const eoiHref = '/contact?tab=eoi';
export const truckLinks = [
  ['Models', '/models'],
  ['Assurance', '/assurance'],
  ['About JAC Trucks', '/about'],
  ['Contact', '/contact'],
];
export function TruckShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const [menu, setMenu] = useState(false);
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
          {truckLinks.map(([label, href]) => (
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
          Fleet evaluation
        </a>
        <Button
          className="truck-menu"
          variant="ghost"
          aria-label={menu ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menu}
          onClick={() => setMenu(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </Button>
      </header>
      <main id="main-content" className="truck-main">
        {children}
      </main>
      <footer className="truck-footer truck-footer-reference">
        <div className="truck-footer-inner">
          <div className="truck-footer-social-row">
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
          <div className="truck-footer-utility">
            <p>
              © {new Date().getFullYear()} JAC Trucks Australia. All Rights
              Reserved.
            </p>
            <nav aria-label="Footer navigation">
              <a href="/privacy">Privacy</a>
              <a href="/legal">Legal</a>
              <a href="/sitemap">Sitemap</a>
              <a href="/contact">Contact</a>
            </nav>
          </div>
        </div>
      </footer>
      <nav className="truck-bottom-bar" aria-label="Quick actions">
        <a href="/models#brochure">
          <FileText size={17} />
          Brochure
        </a>
        <a href={eoiHref}>
          EOI
          <ArrowUpRight size={16} />
        </a>
        <a className="btn btn-primary truck-header-cta" href={fleetHref}>
          Fleet evaluation
        </a>
      </nav>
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
