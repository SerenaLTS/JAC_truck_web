'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export function TruckContactPanel() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <section
      className="truck-contact-panel"
      aria-labelledby="truck-contact-panel-title"
    >
      <div className="truck-contact-panel-inner">
        <h2 id="truck-contact-panel-title">
          Start the Conversation.
          <br />
          Talk to the JAC Trucks team.
        </h2>
        <form
          className="truck-contact-panel-form"
          onChange={() => setSubmitted(false)}
          onSubmit={(event) => {
            event.preventDefault();
            setSubmitted(true);
          }}
        >
          <div className="truck-contact-panel-fields">
            <label>
              First Name *
              <input
                name="firstName"
                autoComplete="given-name"
                required
                maxLength={100}
              />
            </label>
            <label>
              Last Name *
              <input
                name="lastName"
                autoComplete="family-name"
                required
                maxLength={100}
              />
            </label>
            <label>
              Company
              <input
                name="company"
                autoComplete="organization"
                maxLength={150}
              />
            </label>
            <label>
              Email address *
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
              />
            </label>
            <label>
              Phone number *
              <input
                name="phone"
                type="tel"
                autoComplete="tel"
                required
                maxLength={30}
              />
            </label>
            <label>
              State *
              <span className="truck-contact-state">
                <select
                  name="state"
                  autoComplete="address-level1"
                  defaultValue=""
                  required
                >
                  <option value="" disabled>
                    Select state
                  </option>
                  {['ACT', 'NSW', 'NT', 'QLD', 'SA', 'TAS', 'VIC', 'WA'].map(
                    (state) => (
                      <option key={state} value={state}>
                        {state}
                      </option>
                    ),
                  )}
                </select>
                <ChevronDown size={16} aria-hidden="true" />
              </span>
            </label>
            <button className="truck-contact-submit" type="submit">
              Submit
            </button>
          </div>
          <p className="truck-contact-panel-status" role="status">
            {submitted
              ? 'Demo only — your enquiry has not been sent or saved.'
              : ''}
          </p>
        </form>
      </div>
    </section>
  );
}
