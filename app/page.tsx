import { TruckContactPanel } from '@/components/trucks/contact-panel';
import { TruckRangeCarousel } from '@/components/trucks/range-carousel';
import { ArrowUpRight } from 'lucide-react';
import { TruckShell, fleetHref, eoiHref } from '@/components/trucks/shell';
export default function Home() {
  return (
    <TruckShell>
      <section className="truck-photo-hero" aria-labelledby="truck-hero-title">
        <img
          className="truck-photo-hero-image"
          src="/images/jac-n45-ev-hero.jpeg"
          alt="White JAC N45 EV electric truck at an Australian port"
          width={2048}
          height={1366}
          fetchPriority="high"
          loading="eager"
        />
        <div className="truck-photo-hero-content">
          <h1 id="truck-hero-title">The electric truck with serious range</h1>
          <p>
            The EV truck you can drive on a car licence - Launching early 2027
          </p>
          <a className="btn btn-primary" href="/models">
            Explore
          </a>
        </div>
      </section>
      <section
        className="truck-history-panel"
        aria-labelledby="truck-history-title"
      >
        <div className="truck-history-content">
          <h2 id="truck-history-title">JAC Still Holds the Top Spot</h2>
          <p>
            In 2025, JAC was China’s #1 exporter of mid-to-high end light
            trucks, a position it has held for more than 18 consecutive years.
          </p>
        </div>
      </section>
      <TruckRangeCarousel />
      <TruckContactPanel />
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
