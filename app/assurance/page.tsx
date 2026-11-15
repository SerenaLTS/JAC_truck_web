import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import { TruckShell, PageHeading, eoiHref } from '@/components/trucks/shell';
export const metadata: Metadata = { title: 'Assurance | JAC Trucks Australia' };
export default function Assurance() {
  return (
    <TruckShell>
      <PageHeading eyebrow="OWNERSHIP & SUPPORT" title="Assurance.">
        The information you need to plan for ownership.
      </PageHeading>
      <div className="truck-information-list">
        {[
          ['Warranty', 'Vehicle and battery warranty information.'],
          [
            'Servicing & parts',
            'Scheduled servicing and parts support information.',
          ],
          ['Roadside support', 'Roadside assistance and support information.'],
        ].map(([title, copy], i) => (
          <section key={title}>
            <span className="truck-index">0{i + 1}</span>
            <div>
              <h2>{title}</h2>
              <p>{copy}</p>
              <p className="truck-pending">
                Full details and applicable terms will be added once confirmed.
              </p>
            </div>
          </section>
        ))}
      </div>
      <section className="truck-callout">
        <div>
          <h2>Have a question about support?</h2>
          <p>Send an enquiry to the JAC Trucks team.</p>
        </div>
        <a href={`${eoiHref}&topic=assurance`} className="btn btn-primary">
          Contact us
          <ArrowUpRight size={16} />
        </a>
      </section>
    </TruckShell>
  );
}
