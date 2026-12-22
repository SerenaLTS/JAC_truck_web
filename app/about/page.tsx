import { PhotoPlaceholder } from '@/components/trucks/photo-placeholder';
import type { Metadata } from 'next';
import { TruckShell } from '@/components/trucks/shell';
export const metadata: Metadata = {
  title: 'About JAC Trucks | JAC Trucks Australia',
};
export default function About() {
  return (
    <TruckShell>
      <section
        className="truck-history-hero"
        aria-labelledby="history-hero-title"
      >
        <h1 id="history-hero-title">A Legacy Built on Trucks.</h1>
        <p>
          Founded in 1964. With trucks a defining part of its identity, it is today a global automotive manufacturer exporting to more than 130 countries and regions.
        </p>
      </section>
      <section
        className="truck-history-collage"
        aria-label="JAC through the years"
      >
        <img
          src="https://imagedelivery.net/86Mp4zXfIaJ0UYDILYNrMw/fe85bb1c-740d-4690-51b0-e17b1ef30500/public"
          alt="JAC historical archive photograph"
          loading="lazy"
        />
        <img
          src="https://imagedelivery.net/86Mp4zXfIaJ0UYDILYNrMw/f3b8dd46-eb7f-40ac-19a4-ee8944976700/public"
          alt="JAC historical archive photograph"
          loading="lazy"
        />
        <img
          src="https://imagedelivery.net/86Mp4zXfIaJ0UYDILYNrMw/373aafc8-3511-4995-9bcf-d609ac6e4c00/public"
          alt="The first HFC1061 light truck rolling off the JAC production line in 1996"
          loading="lazy"
        />
        <img
          src="https://imagedelivery.net/86Mp4zXfIaJ0UYDILYNrMw/307e92f0-a992-4190-b8d7-ea8585d5b400/public"
          alt="JAC bus chassis development in 1990"
          loading="lazy"
        />
      </section>
            <section
        className="truck-history-foundation"
        aria-labelledby="history-foundation-title"
      >
        <div className="truck-history-foundation-inner">
          <div className="truck-history-media">
            <img
              className="truck-history-export-image"
              src="https://imagedelivery.net/86Mp4zXfIaJ0UYDILYNrMw/1ab0a7cc-b35d-4a97-a1c2-aa2207605200/public"
              alt="JAC trucks"
              loading="lazy"
            />
          </div>

          <div className="truck-history-copy">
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
        </div>
      </section>

      <section
        className="truck-history-foundation truck-history-export"
        aria-labelledby="history-export-title"
      >
        <div className="truck-history-foundation-inner">
          <div className="truck-history-copy">
            <h2 id="history-export-title">
              JAC Still Holds the Top Spot.
            </h2>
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
          </div>

          <div className="truck-history-media">
            <img
              className="truck-history-export-image"
              src="https://imagedelivery.net/86Mp4zXfIaJ0UYDILYNrMw/4b8f0bf5-7eee-429d-7a08-8ebde5860e00/public"
              alt="JAC trucks"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section
        className="truck-history-foundation truck-history-innovation"
        aria-labelledby="history-innovation-title"
      >
        <div className="truck-history-foundation-inner">
          <div className="truck-history-media">
            <img
              className="truck-history-export-image"
              src="https://imagedelivery.net/86Mp4zXfIaJ0UYDILYNrMw/be830d3d-0dbe-43bd-fafb-28bccc2d1400/public"
              alt="JAC innovation"
              loading="lazy"
            />
          </div>

          <div className="truck-history-copy">
            <h2 id="history-innovation-title">
              Innovation backed by investment.
            </h2>
            <p className="truck-history-stat">16,000+ PATENTS.</p>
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
            <p>
              JAC also maintains long-standing partnerships with more than 40
              Fortune Global 500 enterprises, including CATL, Cummins and
              Volkswagen.
            </p>
          </div>
        </div>
      </section>

      <section
        className="truck-history-foundation truck-history-local"
        aria-labelledby="history-local-title"
      >
        <div className="truck-history-foundation-inner">
          <div className="truck-history-copy">
            <h2 id="history-local-title">
              Global Experience. Local commitment.
            </h2>
            <p className="truck-history-stat">
              Arriving 2027.
            </p>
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
          </div>

          <div className="truck-history-media">
            <img
              className="truck-history-export-image"
              src="https://imagedelivery.net/86Mp4zXfIaJ0UYDILYNrMw/fd188752-8a6a-4cce-7e7b-4a82cba7f500/public"
              alt="JAC trucks in Australia"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </TruckShell>
  );
}
