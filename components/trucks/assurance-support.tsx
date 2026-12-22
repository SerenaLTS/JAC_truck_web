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
  const [open, setOpen] = useState<number[]>(
    items.map((_, index) => index)
  );
  return (
    <section
      className="truck-assurance-support"
      aria-labelledby="operation-title"
    >
      <div className="truck-assurance-support-inner">
        <div className="truck-assurance-support-visual">
          <h2 id="operation-title">Support for the whole operation.</h2>
          <img
            className="truck-assurance-support-image"
            src="/images/assurance/2027_JAC_N45-80.jpg"
            alt="assurance support"
            loading="lazy"
          />
        </div>
        <div>
          <div className="truck-support-accordion">
            {items.map((item, index) => (
              <div className="truck-support-item" key={item.title}>
                <h3>
                  <button
                    type="button"
                    id={`support-trigger-${index}`}
                    aria-expanded={open.includes(index)}
                    aria-controls={`support-panel-${index}`}
                    onClick={() =>
                      setOpen(prev =>
                        prev.includes(index)
                          ? prev.filter(i => i !== index)
                          : [...prev, index]
                      )
                    }
                  >
                    {item.title}
                    <ChevronDown size={20} aria-hidden="true" />
                  </button>
                </h3>
                <div
                  id={`support-panel-${index}`}
                  role="region"
                  aria-labelledby={`support-trigger-${index}`}
                  aria-hidden={!open.includes(index)}
                  className={`truck-assurance-accordion-panel${open.includes(index) ? ' is-open' : ''}`}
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
        <figcaption>— Jeff Morgan, Director Heavy Commercial</figcaption>
      </figure>
    </section>
  );
}
