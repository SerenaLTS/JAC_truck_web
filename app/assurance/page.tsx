import type { Metadata } from 'next';
import { AssuranceSupport } from '@/components/trucks/assurance-support';
import { ArrowUpRight, Check } from 'lucide-react';
import { TruckShell, eoiHref } from '@/components/trucks/shell';
export const metadata: Metadata = { title: 'Assurance | JAC Trucks Australia' };
export default function Assurance() {
  return (
    <TruckShell>
      <section
        className="truck-assurance-intro"
        aria-labelledby="assurance-title"
      >
        <div className="truck-assurance-layout">
          <div className="truck-assurance-copy">
            <h1 id="assurance-title">
              Global Scale. Australian Accountability.
            </h1>
            <p>
              JAC Trucks Australia is lining up service points, parts and people
              ahead of launch, so support is there from the day your truck is
              delivered.
            </p>
            <ul>
              <li>
                <Check aria-hidden="true" />
                <span>
                  <strong>Service points</strong> along the east coast + more on
                  the way
                </span>
              </li>
              <li>
                <Check aria-hidden="true" />
                <span>
                  <strong>Local parts</strong> supply chain set up for
                  Australian fleets
                </span>
              </li>
              <li>
                <Check aria-hidden="true" />
                <span>
                  <strong>Australian-based specialists</strong> as your contact
                  from the first enquiry
                </span>
              </li>
              <li>
                <Check aria-hidden="true" />
                <span>
                  <strong>Your whole team</strong> covered: drivers, fleet and
                  operations, and workshops
                </span>
              </li>
            </ul>
          </div>
          <img
            className="truck-assurance-map"
            src="/images/map-east-australia.png"
            alt="JAC Trucks service network map across eastern Australia"
          />
        </div>
      </section>
      <AssuranceSupport />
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
