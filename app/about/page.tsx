import { TruckEnquiryPanel } from '@/components/trucks/enquiry-panel';
import { PhotoPlaceholder } from '@/components/trucks/photo-placeholder';
import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import { TruckShell, fleetHref } from '@/components/trucks/shell';
export const metadata: Metadata = {
  title: 'About JAC Trucks | JAC Trucks Australia',
};
export default function About() {
  return (
    <TruckShell contactPanel={<TruckEnquiryPanel />}>
      <section
        className="truck-history-hero"
        aria-labelledby="history-hero-title"
      >
        <h1 id="history-hero-title">A Legacy Built on Trucks.</h1>
        <p>
          Founded in 1964, JAC has grown from its beginnings in China into a
          global automotive manufacturer, with trucks a defining part of its
          identity.
        </p>
      </section>
      <section
        className="truck-history-collage"
        aria-label="JAC through the years"
      >
        <img
          src="/images/history/archive-1.jpg"
          alt="JAC historical archive photograph"
          loading="lazy"
        />
        <img
          src="/images/history/archive-2.jpg"
          alt="JAC historical archive photograph"
          loading="lazy"
        />
        <img
          src="/images/history/archive-3.jpg"
          alt="The first HFC1061 light truck rolling off the JAC production line in 1996"
          loading="lazy"
        />
        <img
          src="/images/history/archive-4.png"
          alt="JAC bus chassis development in 1990"
          loading="lazy"
        />
      </section>
      <section
        className="truck-history-foundation"
        aria-labelledby="history-foundation-title"
      >
        <div className="truck-history-foundation-inner">
          <h2 id="history-foundation-title">
            More than a history. A foundation for what’s next.
          </h2>
          <p className="truck-history-stat">12M+ VEHICLES.</p>
          <p>
            With its roots in commercial vehicle manufacturing, JAC has expanded
            beyond trucks into passenger vehicles and utes, growing into a
            diverse automotive manufacturer.
          </p>
          <p>
            Today, JAC has delivered more than 12 million vehicles worldwide
            across its truck, ute and passenger vehicle ranges.
          </p>
        </div>
      </section>
      <section
        className="truck-history-foundation truck-history-export"
        aria-labelledby="history-export-title"
      >
        <div className="truck-history-foundation-inner">
          <h2 id="history-export-title">JAC Still Holds the Top Spot.</h2>
          <p className="truck-history-stat">18 YEARS, #1</p>
          <p>
            JAC's position in the global light truck market is backed by a
            long-standing record of export success.
          </p>
          <p>
            Its mid-to-high-end light-duty trucks have ranked number one for
            export volume in China's light truck industry for 18 years, with the
            latest results reaffirming its position in 2025.
          </p>
          <img
            className="truck-history-export-image"
            src="/images/history/jac-trucks.avif"
            alt="JAC trucks"
            loading="lazy"
          />
        </div>
      </section>
      <section
        className="truck-history-foundation truck-history-innovation"
        aria-labelledby="history-innovation-title"
      >
        <div className="truck-history-foundation-inner">
          <h2 id="history-innovation-title">
            Innovation backed by investment.
          </h2>
          <p>
            JAC became the first Chinese automotive brand to exceed 10,000
            patents in 2018. Today, its portfolio has grown to more than 16,000
            granted patents, including over 4,000 invention patents.
          </p>
          <p>
            With research and development facilities in China and Italy, JAC
            continues to invest in advancing vehicle technology and engineering
            capabilities.
          </p>
          <PhotoPlaceholder
            title="Research and development"
            suggestion="Research and development image coming soon."
            ratio="21:9"
          />
          <p>
            JAC also maintains long-standing partnerships with more than 40
            Fortune Global 500 enterprises, including CATL, Cummins and
            Volkswagen.
          </p>
          <div
            className="truck-history-partner-logos"
            aria-label="Volkswagen and CATL"
          >
            <img
              src="/images/history/volkswagen-logo.svg"
              alt="Volkswagen"
              width="96"
              height="96"
              loading="lazy"
            />
            <img
              src="/images/history/catl-logo.svg"
              alt="CATL"
              width="210"
              height="45"
              loading="lazy"
            />
          </div>
        </div>
      </section>
      <section
        className="truck-history-foundation truck-history-local"
        aria-labelledby="history-local-title"
      >
        <div className="truck-history-foundation-inner">
          <h2 id="history-local-title">Global Experience. Local commitment.</h2>
          <p>
            JAC's international operations are supported by 9 overseas
            subsidiaries and joint ventures, 31 global production facilities and
            design centres in China and Italy.
          </p>
          <p>
            In Australia, JAC is building on this global foundation with local
            parts warehousing and an expanding service network, supporting
            customers throughout their ownership journey.
          </p>
          <PhotoPlaceholder
            title="AUSTRALIA IMAGE HERE: to come"
            suggestion=""
            ratio="21:9"
          />
        </div>
      </section>
      <div className="truck-about-with-photo">
        <section className="truck-editorial">
          <h2>Start with your business.</h2>
          <p>
            Every operation has different requirements. Explore N45EV / N65EV,
            review ownership information, and tell us what you need from your
            next truck.
          </p>
          <p>
            Our fleet evaluation enquiry helps start that conversation, with
            space to share your business, fleet and operating requirements.
          </p>
          <div className="truck-actions">
            <a href="/models" className="btn btn-outline">
              Explore N45EV / N65EV
              <ArrowUpRight size={16} />
            </a>
            <a href={fleetHref} className="truck-text-link">
              Fleet evaluation
              <ArrowUpRight size={16} />
            </a>
          </div>
        </section>
        <PhotoPlaceholder
          title="The people behind your truck."
          suggestion="Suggested photo: the JAC Trucks Australia team, or a truck at your depot."
          ratio="3:2"
        />
      </div>
      <section className="truck-callout">
        <div>
          <h2>Stay connected.</h2>
          <p>Follow JAC Trucks Australia on LinkedIn.</p>
        </div>
        <a
          className="btn btn-outline"
          href="https://www.linkedin.com/company/jac-trucks-australia/home/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Visit LinkedIn
          <ArrowUpRight size={16} />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </section>
    </TruckShell>
  );
}
