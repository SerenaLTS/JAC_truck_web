import { PhotoPlaceholder } from '@/components/trucks/photo-placeholder';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { TruckShell, fleetHref, eoiHref } from '@/components/trucks/shell';
export default function Home() {
  return (
    <TruckShell>
      <section className="truck-home-intro truck-home-with-photo">
        <div className="truck-home-copy">
        <p className="eyebrow">JAC TRUCKS AUSTRALIA</p>
        <h1>
          Your next move.
          <br />
          Made electric.
        </h1>
        <p>
          Explore N45EV / N65EV, learn about ownership support,
          <br className="truck-desktop-break" /> or talk to us about your fleet.
        </p>
        <div className="truck-actions">
          <a className="btn btn-primary" href="/models">
            Explore the truck
            <ArrowRight size={16} />
          </a>
          <a className="truck-text-link" href={fleetHref}>
            Fleet evaluation
            <ArrowUpRight size={16} />
          </a>
        </div>
        </div>
        <PhotoPlaceholder title="Your truck. At work." ratio="21:9" suggestion="Suggested photo: a wide landscape of N45EV / N65EV in an Australian working environment." />
      </section>
      <nav className="truck-quick-nav" aria-label="Explore JAC Trucks">
        <span>QUICK LINKS</span>
        <a href="/models">
          N45EV / N65EV
          <ArrowUpRight size={16} />
        </a>
        <a href="/assurance">
          Assurance
          <ArrowUpRight size={16} />
        </a>
        <a href="/about">
          About JAC Trucks
          <ArrowUpRight size={16} />
        </a>
        <a href={eoiHref}>
          Register interest
          <ArrowUpRight size={16} />
        </a>
      </nav>
      <section className="truck-home-section">
        <div className="truck-section-heading">
          <span className="truck-index">01</span>
          <div>
            <h2>Meet N45EV / N65EV.</h2>
            <p>Your next step in electric trucking.</p>
          </div>
          <a className="truck-text-link" href="/models">
            View model
            <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="truck-home-models truck-single-model">
          <a href="/models#overview">
            <span className="eyebrow">ELECTRIC TRUCK</span>
            <h3>N45EV / N65EV</h3>
            <span>
              Explore model information
              <ArrowUpRight size={18} />
            </span>
          </a>
        </div>
      </section>
      <section className="truck-home-section truck-home-directory">
        <div className="truck-section-heading">
          <span className="truck-index">02</span>
          <div>
            <h2>The information you need.</h2>
            <p>Find your next step.</p>
          </div>
        </div>
        <div>
          {[
            [
              'Assurance',
              'Explore the support behind your truck.',
              '/assurance',
            ],
            [
              'About JAC Trucks',
              'An introduction to JAC Trucks Australia.',
              '/about',
            ],
            [
              'Contact',
              'Fleet evaluation or expression of interest.',
              '/contact',
            ],
          ].map(([title, copy, href]) => (
            <a className="truck-directory-row" href={href} key={href}>
              <div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
              <ArrowUpRight size={20} />
            </a>
          ))}
        </div>
      </section>
      <section className="truck-callout">
        <div>
          <p className="eyebrow">FOR YOUR BUSINESS</p>
          <h2>Considering an electric fleet?</h2>
          <p>
            Tell us about your operation and what you need from your next truck.
          </p>
        </div>
        <a className="btn btn-primary" href={fleetHref}>
          Fleet evaluation
          <ArrowUpRight size={16} />
        </a>
      </section>
    </TruckShell>
  );
}
