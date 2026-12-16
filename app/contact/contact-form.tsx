'use client';
import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { enquiryEndpoint, sendEnquiry } from '@/lib/enquiry';
import { TurnstileWidget } from '@/components/trucks/turnstile-widget';

type Tab = 'fleet-evaluation' | 'eoi';
export function EnquiryForm({
  kind,
  topic,
  title = 'Enter your details to submit your enquiry.',
  showIntro = true,
  active = true,
}: {
  kind: Tab;
  topic: string;
  title?: string;
  showIntro?: boolean;
  active?: boolean;
}) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const configured = Boolean(enquiryEndpoint());
  const isBrochureRequest = topic === 'brochure';

  async function submit(form: HTMLFormElement) {
    setStatus('sending');
    try {
      await sendEnquiry(form, kind);
      setStatus('sent');
      form.reset();
    } catch (error) {
      setStatus(error instanceof Error && error.message === 'not-configured' ? 'idle' : 'error');
    } finally {
      setTurnstileResetKey((key) => key + 1);
    }
  }

  return (
    <form
      className="truck-enquiry"
      onChange={() => setStatus('idle')}
      onSubmit={(event) => {
        event.preventDefault();
        void submit(event.currentTarget);
      }}
    >
      <h2>{isBrochureRequest ? 'Request a Brochure' : title}</h2>
      {showIntro && (
        <p className="truck-form-intro">
          {isBrochureRequest
            ? 'Enter your details and the JAC Trucks team will follow up with N45EV / N65EV brochure information.'
            : kind === 'fleet-evaluation'
            ? 'Tell us about your business and your fleet evaluation requirements.'
            : 'Register your interest in the JAC Trucks N45EV / N65EV.'}
        </p>
      )}
      {isBrochureRequest && <input type="hidden" name="topic" value="brochure" />}
      <div className="truck-form-grid">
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
          Email Address *
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
          />
        </label>
        <label>
          Phone Number *
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            maxLength={30}
          />
        </label>
        <label>
          Postcode *
          <input
            name="postcode"
            autoComplete="postal-code"
            inputMode="numeric"
            pattern="[0-9]{4}"
            title="Enter a four-digit Australian postcode"
            maxLength={4}
            required
          />
        </label>
        {kind === 'fleet-evaluation' && (
          <>
            <label>
              Company Name *
              <input
                name="company"
                autoComplete="organization"
                required
                maxLength={150}
              />
            </label>
            <label>
              Current Fleet Size
              <select name="fleetSize" defaultValue="">
                <option value="">Please select</option>
                <option>1–5 vehicles</option>
                <option>6–20 vehicles</option>
                <option>21–50 vehicles</option>
                <option>51+ vehicles</option>
                <option>Planning a new fleet</option>
              </select>
            </label>
          </>
        )}
        <label className="truck-full-field">
          Comments
          <textarea
            name="comments"
            rows={2}
            maxLength={3000}
            defaultValue={
              topic === 'brochure'
                ? 'I would like information about the N45EV / N65EV brochure.'
                : topic === 'assurance'
                  ? 'I would like more information about JAC Trucks assurance.'
                  : ''
            }
          />
        </label>
      </div>
      <label className="truck-honeypot" aria-hidden="true">
        Leave this field empty
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <TurnstileWidget resetKey={turnstileResetKey} active={active} />
      <label className="truck-consent">
        <input name="privacyConsent" type="checkbox" required />
        <span>
          I agree that my information will be handled by JAC Trucks in
          accordance with their{' '}
          <a href="/privacy" target="_blank" rel="noopener noreferrer">
            Privacy Policy<span className="sr-only"> (opens in a new tab)</span>
          </a>
          . *
        </span>
      </label>
      <p className="truck-form-demo">
        {configured
          ? 'Your enquiry will be sent to the JAC Trucks team.'
          : 'Preview only. This form is not connected and will not send or save your details.'}
      </p>
      <Button type="submit" className="truck-submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Submit'}
      </Button>
      <p className="truck-submit-status" role="status" aria-live="polite">
        {status === 'sent'
          ? isBrochureRequest
            ? 'Thank you. Your brochure request has been sent.'
            : 'Thank you. Your enquiry has been sent.'
          : status === 'error'
            ? 'We could not send your enquiry. Please try again.'
            : '\u00a0'}
      </p>
    </form>
  );
}
export default function ContactForm() {
  const query = useSearchParams();
  const router = useRouter();
  const tab: Tab = query.get('tab') === 'eoi' ? 'eoi' : 'fleet-evaluation';
  return (
    <Tabs
      className="truck-contact-tabs"
      value={tab}
      onValueChange={(value) => {
        const params = new URLSearchParams(query.toString());
        params.set('tab', String(value));
        params.delete('model');
        router.replace(`/contact?${params.toString()}`, { scroll: false });
      }}
    >
      <TabsList aria-label="Enquiry type">
        <TabsTrigger value="fleet-evaluation">Fleet Evaluation</TabsTrigger>
        <TabsTrigger value="eoi">Express Interest</TabsTrigger>
      </TabsList>
      <TabsContent value="fleet-evaluation" keepMounted>
        <EnquiryForm kind="fleet-evaluation" topic={query.get('topic') ?? ''} showIntro={false} active={tab === 'fleet-evaluation'} />
      </TabsContent>
      <TabsContent value="eoi" keepMounted>
        <EnquiryForm kind="eoi" topic={query.get('topic') ?? ''} showIntro={false} active={tab === 'eoi'} />
      </TabsContent>
    </Tabs>
  );
}
