'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { PhotoPlaceholder } from './photo-placeholder';

const items = [
  {
    title: 'Drivers',
    copy: 'Familiarisation with the truck and confident day-to-day operation.',
  },
  {
    title: 'Fleet & Operations Teams',
    copy: 'Helping reduce whole-of-life fleet costs, planning charging infrastructure and integrating the truck into day-to-day operations.',
  },
  {
    title: 'Workshops',
    copy: 'On-site technical training, including vehicle systems, safe working practices and maintenance requirements, and local technical support.',
  },
];

export function AssuranceSupport() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section
      className="truck-assurance-support"
      aria-labelledby="operation-title"
    >
      <div className="truck-assurance-support-inner">
        <PhotoPlaceholder
          title="Support for your team"
          suggestion="Image to come."
          ratio="4:3"
        />
        <div>
          <h2 id="operation-title">Support for the whole operation.</h2>
          <div className="truck-support-accordion">
            {items.map((item, index) => (
              <div className="truck-support-item" key={item.title}>
                <h3>
                  <button
                    type="button"
                    id={`support-trigger-${index}`}
                    aria-expanded={open === index}
                    aria-controls={`support-panel-${index}`}
                    onClick={() => setOpen(open === index ? null : index)}
                  >
                    {item.title}
                    <ChevronDown size={20} aria-hidden="true" />
                  </button>
                </h3>
                <div
                  id={`support-panel-${index}`}
                  role="region"
                  aria-labelledby={`support-trigger-${index}`}
                  aria-hidden={open !== index}
                  className={`truck-assurance-accordion-panel${open === index ? ' is-open' : ''}`}
                >
                  <div>
                    <p>{item.copy}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <figure className="truck-assurance-quote">
        <blockquote>
          <p>
            “We’re not here just to sell you a truck. We’re here to keep your
            fleet moving. Treat the JAC Trucks teams as an extension of your
            own. We’ll work across every level of your business, from drivers to
            decision-makers, to make the transition to JAC Trucks work.”
          </p>
        </blockquote>
        <figcaption>— Jeff Morgan</figcaption>
      </figure>
    </section>
  );
}
