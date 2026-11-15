'use client';
import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';

type Tab = 'fleet-evaluation' | 'eoi';
function EnquiryForm({
  kind,
  initialModel,
  topic,
}: {
  kind: Tab;
  initialModel: string;
  topic: string;
}) {
  const [submitted, setSubmitted] = useState(false);
  return (
    <form
      className="truck-enquiry"
      onChange={() => setSubmitted(false)}
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
    >
      <h2>Enter your details to submit your enquiry.</h2>
      <p className="truck-form-intro">
        {kind === 'fleet-evaluation'
          ? 'Tell us about your business and your fleet evaluation requirements.'
          : 'Register your interest in the JAC Trucks electric range.'}
      </p>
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
        <label>
          Model of Interest
          <select name="model" defaultValue={initialModel}>
            <option value="">Please select</option>
            <option>N45EV</option>
            <option>N65EV</option>
            <option>Both models</option>
            <option>Not sure yet</option>
          </select>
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
        Frontend preview only. No information is sent or saved.
      </p>
      <Button type="submit" className="truck-submit">
        Submit
      </Button>
      <p className="truck-submit-status" role="status">
        {submitted
          ? `${kind === 'fleet-evaluation' ? 'Fleet evaluation' : 'EOI'} preview complete. Your details have not been sent or saved.`
          : '\u00a0'}
      </p>
    </form>
  );
}
export default function ContactForm() {
  const query = useSearchParams();
  const router = useRouter();
  const tab: Tab = query.get('tab') === 'eoi' ? 'eoi' : 'fleet-evaluation';
  const rawModel = query.get('model') ?? '';
  const model = ['N45EV', 'N65EV'].includes(rawModel) ? rawModel : '';
  return (
    <Tabs
      className="truck-contact-tabs"
      value={tab}
      onValueChange={(value) => {
        const params = new URLSearchParams(query.toString());
        params.set('tab', String(value));
        router.replace(`/contact?${params.toString()}`, { scroll: false });
      }}
    >
      <TabsList aria-label="Enquiry type">
        <TabsTrigger value="fleet-evaluation">Fleet evaluation</TabsTrigger>
        <TabsTrigger value="eoi">EOI</TabsTrigger>
      </TabsList>
      <TabsContent value="fleet-evaluation" keepMounted>
        <EnquiryForm
          kind="fleet-evaluation"
          initialModel={model}
          topic={query.get('topic') ?? ''}
        />
      </TabsContent>
      <TabsContent value="eoi" keepMounted>
        <EnquiryForm
          kind="eoi"
          initialModel={model}
          topic={query.get('topic') ?? ''}
        />
      </TabsContent>
    </Tabs>
  );
}
