import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import {
  TruckShell,
  PageHeading,
  fleetHref,
  eoiHref,
} from '@/components/trucks/shell';
export const metadata: Metadata = { title: 'Sitemap | JAC Trucks Australia' };
export default function Sitemap() {
  return (
    <TruckShell>
      <PageHeading eyebrow="FIND YOUR WAY" title="Sitemap." />
      <nav className="truck-sitemap" aria-label="Sitemap">
        {[
          ['Homepage', '/'],
          ['Models — N45EV / N65EV', '/models'],
          ['Assurance', '/assurance'],
          ['About JAC Trucks', '/about'],
          ['Contact', '/contact'],
          ['Fleet evaluation', fleetHref],
          ['EOI', eoiHref],
          ['Brochure', '/models#brochure'],
          ['Privacy', '/privacy'],
          ['Legal', '/legal'],
        ].map(([label, href]) => (
          <a href={href} key={label}>
            {label}
            <ArrowUpRight size={17} />
          </a>
        ))}
      </nav>
    </TruckShell>
  );
}
