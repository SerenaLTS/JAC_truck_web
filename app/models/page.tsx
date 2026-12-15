import { TruckEnquiryPanel } from '@/components/trucks/enquiry-panel';
import { TruckSafetyPanel } from '@/components/trucks/safety-panel';
import { PhotoPlaceholder } from '@/components/trucks/photo-placeholder';
import type { Metadata } from 'next';
import { ArrowUpRight, Video } from 'lucide-react';
import { TruckShell, eoiHref } from '@/components/trucks/shell';
export const metadata: Metadata = {
  title: 'N45EV / N65EV | JAC Trucks Australia',
};
export default function Models() {
  return (
    <TruckShell contactPanel={<TruckEnquiryPanel />}>      
      
      <section
        className="truck-model-video"
        aria-label="JAC N45EV and N65EV model video"
      >
        <iframe
          src="https://customer-y5nzzjm4xyxhhg1m.cloudflarestream.com/bc3fbba3392796ebb48c4f35ae9a29b9/iframe?poster=https%3A%2F%2Fcustomer-y5nzzjm4xyxhhg1m.cloudflarestream.com%2Fbc3fbba3392796ebb48c4f35ae9a29b9%2Fthumbnails%2Fthumbnail.jpg%3Ftime%3D%26height%3D600?autoplay=true&muted=true&loop=true&controls=false"
          allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture;"
          title="Truck Model Page Banner"
          allowFullScreen
        />
      </section>


      <header className="truck-model-introduction">
        <p className="eyebrow">New Generation N45EV and N65EV</p>
        <h1>
          One Electric Platform.
          <br />
          Multiple ways to work.
        </h1>
        <p className="truck-model-subhead">
          The JAC N45EV and N65EV share one electric platform, engineered around
          the work your fleet does.
        </p>
      </header>
      <div className="truck-model-details">
        <div className="truck-model-spec-section">
          <img
              className="truck-model-comparison-image"
              src="https://imagedelivery.net/86Mp4zXfIaJ0UYDILYNrMw/726ebc1c-d95e-4429-9bfc-58e7e3515000/public"
              alt="JAC N45EV and N65EV truck comparison"
              loading="lazy"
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
            <p>Go Electric. Keep the Capability.</p>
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
              Express Interest
              <ArrowUpRight size={16} />
            </a>
          </section>
        </div>
        <section
          className="truck-weight-class"
          aria-labelledby="truck-weight-title"
        >
          <div className="truck-weight-visual">
            <img
              className="truck-model-comparison-image"
              src="https://imagedelivery.net/86Mp4zXfIaJ0UYDILYNrMw/bc2144e4-67ce-4b99-c311-e812c6e06100/public"
              alt="JAC N45EV and N65EV truck comparison"
              loading="lazy"
            />
          </div>
          <div className="truck-weight-copy">
            <h2 id="truck-weight-title">Choose your weight class.</h2>
            <p className="truck-weight-intro">
              The N45EV and N65EV differ in GVM, and in the licence needed to
              drive them.
            </p>
            <p>
              The N45EV is rated at <strong>4.5t GVM</strong> and the N65EV at{' '}
              <strong>6.5t GVM</strong>. Both are available on a choice of two
              wheelbases and can be specified for a wide range of work, from
              delivery, trades and service to refrigerated freight, tipping and
              waste collection, with the body configuration chosen to suit the job.
            </p>
            <div className="truck-wheelbase-callout">
              <span>BOTH MODELS. TWO WHEELBASES.</span>
              <strong>3365 mm or 3845 mm</strong>
            </div>
            <p>
              GVM also determines the licence required, and every vehicle in a
              fleet depends on licensed drivers being available to operate it.
              The N45EV is operated on a{' '}
              <strong className="truck-licence-highlight">car licence</strong>,
              {' '}which means <strong>more of a fleet’s drivers</strong> are
              licensed to operate it. The N65EV is operated on a{' '}
              <strong className="truck-licence-highlight">Light Rigid licence</strong>
              {' '}and suits work that calls for a higher payload. Selecting the
              model that matches both the task and the available drivers supports
              more flexible fleet planning.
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
                  'Other body configurations are available.',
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
            <a className="truck-text-link" href="#request-conversation">
              Talk to the team about your application
            </a>
          </div>
        </section>
        <TruckSafetyPanel />
        <section
          className="truck-brochure-request"
          id="brochure"
          aria-label="Request brochure"
        >
          <a
            className="truck-brochure-button"
            href={`${eoiHref}&topic=brochure`}
          >
            Request Brochure
          </a>
        </section>
      </div>
    </TruckShell>
  );
}
