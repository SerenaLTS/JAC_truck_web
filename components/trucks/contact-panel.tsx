'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { enquiryEndpoint, sendEnquiry } from '@/lib/enquiry';
import { TurnstileWidget } from '@/components/trucks/turnstile-widget';

export function TruckContactPanel() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const configured = Boolean(enquiryEndpoint());

  async function submit(form: HTMLFormElement) {
    setStatus('sending');
    try {
      await sendEnquiry(form, 'quick');
      setStatus('sent');
      form.reset();
    } catch (error) {
      setStatus(error instanceof Error && error.message === 'not-configured' ? 'idle' : 'error');
    } finally {
      setTurnstileResetKey((key) => key + 1);
    }
  }

  return (
    <section
      className="truck-contact-panel"
      aria-labelledby="truck-contact-panel-title"
    >
      <div className="truck-contact-panel-inner">
        <h2 id="truck-contact-panel-title">Talk to the JAC Truck team</h2>
        <form
          className="truck-contact-panel-form"
          onChange={() => setStatus('idle')}
          onSubmit={(event) => {
            event.preventDefault();
            void submit(event.currentTarget);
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
          </div>
          <label className="truck-contact-consent">
            <input name="privacyConsent" type="checkbox" required />
            <span>
              I agree that my details may be used to respond to this enquiry in
              accordance with the <a href="/privacy">Privacy Policy</a>. *
            </span>
          </label>
          <label className="truck-honeypot" aria-hidden="true">
            Leave this field empty
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
          <TurnstileWidget resetKey={turnstileResetKey} />
          <button className="truck-contact-submit" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Submit'}
          </button>
          <p className="truck-contact-panel-status" role="status">
            {status === 'sent'
              ? 'Thank you. Your enquiry has been sent.'
              : status === 'sending'
                ? 'Sending…'
                : status === 'error'
                  ? 'We could not send your enquiry. Please try again.'
                  : configured
                    ? 'Your enquiry will be sent to the JAC Trucks team.'
                    : 'Preview only. This form is not connected and will not send or save your details.'}
          </p>
        </form>
      </div>
    </section>
  );
}
