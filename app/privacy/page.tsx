import type { Metadata } from 'next';
import { TruckShell, PageHeading } from '@/components/trucks/shell';
export const metadata: Metadata = { title: 'Privacy | JAC Trucks Australia' };
export default function Privacy() {
  return (
    <TruckShell>
      <PageHeading eyebrow="INFORMATION" title="Privacy." />
      <section className="truck-editorial">
        <h2>Privacy policy — awaiting publication.</h2>
        <p>
          This page reserves a place for the approved JAC Trucks Australia
          privacy policy.
        </p>
        <p>
          The enquiry forms in this frontend preview do not transmit or save
          your entries. The published privacy policy and consent wording will be
          reviewed before live enquiry collection is enabled.
        </p>
        <a className="truck-text-link" href="/contact">
          Return to Contact →
        </a>
      </section>
    </TruckShell>
  );
}
