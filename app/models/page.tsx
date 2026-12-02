import { TruckEnquiryPanel } from '@/components/trucks/enquiry-panel';
import { TruckSafetyPanel } from '@/components/trucks/safety-panel';
import { PhotoPlaceholder } from '@/components/trucks/photo-placeholder';
import type { Metadata } from 'next';
import { ArrowUpRight, FileText, Video } from 'lucide-react';
import { TruckShell, fleetHref, eoiHref } from '@/components/trucks/shell';
export const metadata: Metadata = {
  title: 'N45EV / N65EV | JAC Trucks Australia',
};
export default function Models() {
  return (
    <TruckShell contactPanel={<TruckEnquiryPanel />}>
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
        <section
          className="truck-weight-class"
          aria-labelledby="truck-weight-title"
        >
          <div className="truck-weight-visual">
            <h2 id="truck-weight-title">Choose your weight class.</h2>
            <PhotoPlaceholder
              title="N45EV / N65EV"
              suggestion="Model comparison image coming soon."
              ratio="3:2"
            />
          </div>
          <div className="truck-weight-copy">
            <p>
              What separates the N45EV and N65EV is GVM, wheelbase and the
              licence needed to drive them.
            </p>
            <p>
              The N45EV is rated at 4.5t GVM and the N65EV at 6.5t GVM, can be
              specified for a wide range of applications, from delivery and
              service work to refrigerated, tray, tipper and municipal bodies,
              with the wheelbase and body configuration chosen to suit the job.
            </p>
            <p>
              GVM also determines the licence required, and every vehicle in a
              fleet depends on licensed drivers being available to operate it.
              The N45EV is operated on a car licence, which means more of a
              fleet’s drivers are licensed to operate it. The N65EV is operated
              on a Light Rigid licence and suits work that calls for a higher
              GVM. Selecting the model that matches both the task and the
              available drivers supports more flexible fleet planning.
            </p>
          </div>
        </section>
        <section
          className="truck-applications"
          aria-labelledby="truck-applications-title"
        >
          <h2 id="truck-applications-title">Specified for the job.</h2>
          <p className="truck-applications-intro">
            The N45EV and N65EV are available on a choice of wheelbases and body
            configurations.
          </p>
          <table className="truck-applications-table">
            <caption className="sr-only">
              Truck applications and body configurations
            </caption>
            <thead>
              <tr>
                <th scope="col">Application</th>
                <th scope="col">Body configuration</th>
                <th scope="col">Built for</th>
              </tr>
            </thead>
            <tbody>
              {[
                [
                  'Delivery and freight',
                  'Pantech',
                  'Enclosed load space for general freight and last-mile delivery.',
                ],
                [
                  'Fresh and chilled goods',
                  'Refrigerated',
                  'Temperature-controlled load space for food and other chilled loads.',
                ],
                [
                  'Trades and service',
                  'Tray',
                  'Open platform for tools, materials and equipment.',
                ],
                [
                  'Councils and municipal',
                  'Tipper',
                  'Tipping body for grounds, maintenance and materials work.',
                ],
                [
                  'Large load areas',
                  'Curtainsider',
                  'Side-loading access for palletised freight.',
                ],
                [
                  '+ More',
                  'Other configurations',
                  'Other body configurations are available. Talk to the team about your application.',
                ],
              ].map(([application, body, description]) => (
                <tr key={application}>
                  <th scope="row">{application}</th>
                  <td className="truck-application-body">{body}</td>
                  <td>{description}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="truck-applications-bottom">
            <p>
              Final tare and payload figures will be confirmed by model and body
              configuration.
            </p>
            <a className="truck-text-link" href={fleetHref}>
              Talk to the team about your application
            </a>
          </div>
        </section>
        <TruckSafetyPanel />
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
