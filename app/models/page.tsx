import type { Metadata } from 'next';
import { ArrowUpRight, FileText } from 'lucide-react';
import {
  TruckShell,
  PageHeading,
  fleetHref,
  eoiHref,
} from '@/components/trucks/shell';
export const metadata: Metadata = {
  title: 'N45EV / N65EV | JAC Trucks Australia',
};
export default function Models() {
  return (
    <TruckShell>
      <PageHeading eyebrow="OUR MODELS" title="N45EV / N65EV">
        Explore the electric truck range and discuss the right fit for your
        operation.
      </PageHeading>
      <nav className="truck-model-nav" aria-label="Model sections">
        <a href="#n45ev">N45EV</a>
        <a href="#n65ev">N65EV</a>
        <a href="#brochure">Brochure</a>
      </nav>
      <div className="truck-model-grid">
        {['N45EV', 'N65EV'].map((model) => (
          <section
            className="truck-model-panel"
            id={model.toLowerCase()}
            key={model}
          >
            <p className="eyebrow">ELECTRIC TRUCK</p>
            <h2>{model}</h2>
            <p>Start a conversation about {model} for your business.</p>
            <dl>
              <div>
                <dt>Model</dt>
                <dd>{model}</dd>
              </div>
              <div>
                <dt>Vehicle type</dt>
                <dd>Electric truck</dd>
              </div>
              <div>
                <dt>Specifications</dt>
                <dd>To be confirmed</dd>
              </div>
              <div>
                <dt>Availability</dt>
                <dd>Enquire with our team</dd>
              </div>
            </dl>
            <a className="truck-text-link" href={`${eoiHref}&model=${model}`}>
              Register interest
              <ArrowUpRight size={16} />
            </a>
          </section>
        ))}
      </div>
      <section className="truck-brochure" id="brochure">
        <FileText size={27} />
        <div>
          <h2>N45EV / N65EV brochure</h2>
          <p>The brochure will be available here once published.</p>
        </div>
        <a className="btn btn-outline" href={`${eoiHref}&topic=brochure`}>
          Enquire about the brochure
          <ArrowUpRight size={16} />
        </a>
      </section>
      <section className="truck-callout">
        <div>
          <h2>Which model fits your fleet?</h2>
          <p>Share your fleet requirements with the team.</p>
        </div>
        <a className="btn btn-primary" href={fleetHref}>
          Fleet evaluation
          <ArrowUpRight size={16} />
        </a>
      </section>
    </TruckShell>
  );
}
