import type { Metadata } from 'next';
import { TruckContactPanel } from '@/components/trucks/contact-panel';
import { AssuranceSupport } from '@/components/trucks/assurance-support';
import { Check, Mail, MapPin } from 'lucide-react';
import { TruckShell } from '@/components/trucks/shell';
export const metadata: Metadata = { title: 'Assurance | JAC Trucks Australia' };
const servicePoints = [
  { id: 1, x: 75.7, y: 50.6 },
  { id: 2, x: 77.5, y: 50.2 },
  { id: 3, x: 73.4, y: 65.8 },
  { id: 4, x: 69.4, y: 68.0 },
  { id: 5, x: 72.1, y: 68.6 },
  { id: 6, x: 70.3, y: 70.5 },
  { id: 7, x: 50.8, y: 79.8 },
  { id: 8, x: 53.0, y: 79.8 },
];
export default function Assurance() {
  return (
    <TruckShell contactPanel={<TruckContactPanel />} dockBeforeContact>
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
                  Australian fleets. Warehouses in Sydney and Melbourne.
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
                  <strong>Whole team support: </strong> drivers, fleet and
                  operations, and workshops
                </span>
              </li>
              <li>
                <Check aria-hidden="true" />
                <span>
                  <strong>24/7</strong> Roadside Assistance.
                </span>
              </li>
            </ul>
          </div>
          <div className="truck-assurance-map-container">
            <img
              className="truck-assurance-map"
              src="/images/map-east-australia-base.png"
              alt="JAC Trucks service network map across eastern Australia"
            />

            <div className="truck-assurance-map-pins">
              {servicePoints.map((point) => (
                <div
                  key={point.id}
                  className="truck-assurance-map-pin"
                  style={{
                    left: `${point.x + 10}%`,
                    top: `${point.y + 2}%`,
                  }}
                >
                  <MapPin size={18} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <AssuranceSupport />
      <section
        className="truck-assurance-team"
        aria-labelledby="truck-team-title"
      >
        <div className="truck-assurance-team-inner">
          <h2 id="truck-team-title">The JAC Trucks Team.</h2>
          <div className="truck-assurance-team-grid">
            {[
              { name: 'Jeff Morgan', role: 'Director – Heavy Commercial', image: '/images/assurance/jeff-morgan.png' },
              { name: 'Finn Dunleavy', role: 'National Operations Manager', image: '/images/assurance/finn-dunleavy.png' },
            ].map((person) => (
              <article className="truck-team-person" key={person.name}>
                <img
                  className="truck-team-portrait"
                  src={person.image}
                  alt={person.name}
                  width={1080}
                  height={1080}
                  loading="lazy"
                  decoding="async"
                />
                <h3>{person.name}</h3>
                <p>{person.role}</p>
                <div
                  className="truck-team-socials"
                  aria-label={`${person.name} contact details`}
                >
                  <button
                    type="button"
                    disabled
                    aria-label={`${person.name} email — to come`}
                    title="Email to come"
                  >
                    <Mail size={21} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    disabled
                    aria-label={`${person.name} LinkedIn — to come`}
                    title="LinkedIn link to come"
                  >
                    <span className="truck-team-linkedin" aria-hidden="true">
                      in
                    </span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </TruckShell>
  );
}
