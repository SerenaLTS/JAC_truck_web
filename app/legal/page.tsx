import type { Metadata } from 'next';
import { TruckShell, PageHeading } from '@/components/trucks/shell';
export const metadata: Metadata = { title: 'Legal | JAC Trucks Australia' };
export default function Legal() {
  return (
    <TruckShell>
      <PageHeading eyebrow="INFORMATION" title="Legal." />
      <section className="truck-editorial">
        <h2>Legal information — awaiting publication.</h2>
        <p>
          This page reserves a place for approved website terms, vehicle
          disclaimers and other legal notices.
        </p>
        <p>
          This is a frontend demonstration. Model specifications, pricing,
          availability and assurance terms have not been published here as
          confirmed product information.
        </p>
        <a className="truck-text-link" href="/contact">
          Contact JAC Trucks →
        </a>
      </section>
    </TruckShell>
  );
}
