import type { Metadata } from 'next';
import { AssuranceSupport } from '@/components/trucks/assurance-support';
import { ArrowUpRight, Check, Mail, UserRound } from 'lucide-react';
import { TruckShell, eoiHref } from '@/components/trucks/shell';
export const metadata: Metadata = { title: 'Assurance | JAC Trucks Australia' };
export default function Assurance() {
  return (
    <TruckShell>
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
                  Australian fleets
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
                  <strong>Your whole team</strong> covered: drivers, fleet and
                  operations, and workshops
                </span>
              </li>
            </ul>
          </div>
          <img
            className="truck-assurance-map"
            src="/images/map-east-australia.png"
            alt="JAC Trucks service network map across eastern Australia"
          />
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
              { name: 'Jeff Morgan', role: 'Director – Heavy Commercial' },
              { name: 'Finn Dunleavy', role: 'National Operations Manager' },
            ].map((person) => (
              <article className="truck-team-person" key={person.name}>
                <div
                  className="truck-team-portrait"
                  role="img"
                  aria-label={`${person.name} — photo to come`}
                >
                  <UserRound size={48} strokeWidth={1} aria-hidden="true" />
                  <span>Photo to come</span>
                </div>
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
      <div className="truck-information-list">
        {[
          ['Warranty', 'Vehicle and battery warranty information.'],
          [
            'Servicing & parts',
            'Scheduled servicing and parts support information.',
          ],
          ['Roadside support', 'Roadside assistance and support information.'],
        ].map(([title, copy], i) => (
          <section key={title}>
            <span className="truck-index">0{i + 1}</span>
            <div>
              <h2>{title}</h2>
              <p>{copy}</p>
              <p className="truck-pending">
                Full details and applicable terms will be added once confirmed.
              </p>
            </div>
          </section>
        ))}
      </div>
      <section className="truck-callout">
        <div>
          <h2>Have a question about support?</h2>
          <p>Send an enquiry to the JAC Trucks team.</p>
        </div>
        <a href={`${eoiHref}&topic=assurance`} className="btn btn-primary">
          Contact us
          <ArrowUpRight size={16} />
        </a>
      </section>
    </TruckShell>
  );
}
