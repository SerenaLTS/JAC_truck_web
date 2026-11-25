import { TruckContactPanel } from '@/components/trucks/contact-panel';
import { TruckRangeCarousel } from '@/components/trucks/range-carousel';
import { TruckShell } from '@/components/trucks/shell';
export default function Home() {
  return (
    <TruckShell contactPanel={<TruckContactPanel />}>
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
    </TruckShell>
  );
}
