import { PhotoPlaceholder } from '@/components/trucks/photo-placeholder';
import type { Metadata } from 'next';
import { ArrowUpRight, FileText, Video } from 'lucide-react';
import { TruckShell, fleetHref, eoiHref } from '@/components/trucks/shell';
export const metadata: Metadata = {
  title: 'N45EV / N65EV | JAC Trucks Australia',
};
export default function Models() {
  return (
    <TruckShell>
      <section
        className="truck-model-video"
        aria-label="Model hero video placeholder"
      >
        <div className="truck-model-video-placeholder">
          <Video aria-hidden="true" size={48} strokeWidth={1.3} />
          <p>N45EV / N65EV</p>
          <span>Video coming soon</span>
        </div>
      </section>
      <header className="truck-model-introduction">
        <p className="eyebrow">New Generation N45EV and N65EV</p>
        <h1>One Electric Platform. Multiple ways to work.</h1>
        <p className="truck-model-subhead">
          The JAC N45EV and N65EV share one electric platform, engineered around
          the work your fleet does.
        </p>
      </header>
      <div className="truck-model-details">
        <nav className="truck-model-nav" aria-label="Model sections">
          <a href="#overview">Overview</a>
          <a href="#specifications">Specifications</a>
          <a href="#brochure">Brochure</a>
        </nav>
        <div className="truck-model-spec-section">
          <PhotoPlaceholder
            title="N45EV / N65EV"
            suggestion="Truck image coming soon."
          />
          <section className="truck-model-panel" id="overview">
            <span
              id="n45ev"
              className="truck-anchor-alias"
              aria-hidden="true"
            />
            <span
              id="n65ev"
              className="truck-anchor-alias"
              aria-hidden="true"
            />
            <p className="eyebrow">ELECTRIC TRUCK</p>
            <h2>N45EV / N65EV</h2>
            <p>Start a conversation about N45EV / N65EV for your business.</p>
            <dl id="specifications">
              <div>
                <dt>Model</dt>
                <dd>N45EV / N65EV</dd>
              </div>
              <div>
                <dt>Vehicle type</dt>
                <dd>Electric truck</dd>
              </div>
              <div>
                <dt>GVM</dt>
                <dd>4,500kg / 6,500kg</dd>
              </div>
              <div>
                <dt>Peak Power</dt>
                <dd>140kW</dd>
              </div>
              <div>
                <dt>Battery</dt>
                <dd>120kW LFP</dd>
              </div>
              <div>
                <dt>Availability</dt>
                <dd>Launching February 2027</dd>
              </div>
            </dl>
            <a className="truck-text-link" href={eoiHref}>
              Register interest
              <ArrowUpRight size={16} />
            </a>
          </section>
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
            <h2>How does it fit your fleet?</h2>
            <p>Share your fleet requirements with the team.</p>
          </div>
          <a className="btn btn-primary" href={fleetHref}>
            Fleet evaluation
            <ArrowUpRight size={16} />
          </a>
        </section>
      </div>
    </TruckShell>
  );
}
