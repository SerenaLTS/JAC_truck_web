'use client';

import { useState } from 'react';
import { ArrowUpRight, ArrowRight, Menu, X, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion';

const fleet = [
  [
    'Business & SME',
    'Practical vehicle options for your team, from one ute to a growing fleet.',
  ],
  [
    'National fleets',
    'Discuss vehicle selection, fleet requirements and ongoing support.',
  ],
  [
    'Government & not-for-profit',
    'Find a vehicle solution for your organisation’s everyday work.',
  ],
];
const support = [
  [
    'Servicing & ownership',
    'Speak to the team about scheduled servicing, ownership support and your nearest service location.',
  ],
  [
    'Warranty & roadside assistance',
    'Ask about the support available for your vehicle, including applicable terms and eligibility.',
  ],
  [
    'Parts & accessories',
    'Discuss genuine parts and accessories to suit your model and the way you work.',
  ],
];
export default function Home() {
  const [menu, setMenu] = useState(false);
  const [sent, setSent] = useState(false);
  const [interest, setInterest] = useState('General enquiry');
  function enquire(topic: string) {
    setInterest(topic);
    setSent(false);
  }
  return (
    <div className="simple-site">
      <header className="simple-header">
        <a href="#top" className="brand" aria-label="JAC Motors home">
          <strong>JAC</strong>
          <span>MOTORS</span>
        </a>
        <nav
          className={menu ? 'simple-nav open' : 'simple-nav'}
          aria-label="Main navigation"
        >
          {[
            ['Models', 'models'],
            ['Fleet', 'fleet'],
            ['Owners & support', 'support'],
            ['Contact', 'contact'],
          ].map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>
              {label}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="btn btn-primary"
          onClick={() => enquire('Test drive')}
        >
          Book a test drive <ArrowUpRight size={15} />
        </a>
        <Button
          className="simple-menu"
          variant="ghost"
          onClick={() => setMenu(!menu)}
          aria-label={menu ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menu}
        >
          {menu ? <X /> : <Menu />}
        </Button>
      </header>
      <main id="top" className="simple-main">
        <section className="simple-intro">
          <p className="eyebrow">JAC MOTORS AUSTRALIA</p>
          <h1>
            Find the right JAC.
            <br />
            Get on with your day.
          </h1>
          <p>
            Explore our vehicles, find support or talk to our team.
            <br className="desktop-break" /> Everything you need, in one place.
          </p>
          <div className="simple-intro-links">
            <a href="#models">
              Explore the range <ArrowRight size={17} />
            </a>
            <a href="#contact" onClick={() => enquire('Fleet enquiry')}>
              Talk to our team <ArrowUpRight size={17} />
            </a>
          </div>
        </section>
        <nav className="quick-links" aria-label="Quick links">
          <span>QUICK LINKS</span>
          {[
            ['Request pricing', 'Pricing'],
            ['Book a test drive', 'Test drive'],
            ['Find a dealer', 'Find a dealer'],
            ['Request a brochure', 'Brochure'],
          ].map(([label, topic]) => (
            <a href="#contact" key={topic} onClick={() => enquire(topic)}>
              {label}
              <ArrowUpRight size={17} />
            </a>
          ))}
        </nav>
        <section className="simple-section" id="models">
          <div className="simple-section-title">
            <span className="section-index">01</span>
            <div>
              <h2>Our range.</h2>
              <p>Two different ways to move your business forward.</p>
            </div>
          </div>
          <div className="model-list">
            {[
              [
                'JAC T9',
                'DIESEL UTE',
                'A practical workmate for the jobsite, the open road and everything in between.',
              ],
              [
                'Hunter PHEV',
                'PLUG-IN HYBRID UTE',
                'Plug-in hybrid capability, with the versatility to handle work and life beyond it.',
              ],
            ].map(([name, type, description]) => (
              <article className="simple-model" key={name}>
                <div>
                  <span className="model-label">{type}</span>
                  <h3>{name}</h3>
                </div>
                <p>{description}</p>
                <div className="row-links">
                  <a href="#contact" onClick={() => enquire(name)}>
                    Enquire about {name}
                    <ArrowUpRight size={16} />
                  </a>
                  <a
                    href="#contact"
                    onClick={() => enquire(`${name} brochure`)}
                  >
                    Request brochure
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="simple-section simple-split" id="fleet">
          <div className="simple-section-title">
            <span className="section-index">02</span>
            <div>
              <h2>Fleet & business.</h2>
              <p>
                One vehicle or a whole fleet.
                <br />
                Let’s find the right fit.
              </p>
              <a
                className="inline-action"
                href="#contact"
                onClick={() => enquire('Fleet enquiry')}
              >
                Discuss your fleet <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
          <div className="info-list">
            {fleet.map(([title, body]) => (
              <a
                className="info-row"
                href="#contact"
                key={title}
                onClick={() => enquire(title)}
              >
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
                <ArrowUpRight size={20} />
              </a>
            ))}
          </div>
        </section>
        <section className="simple-section simple-split" id="support">
          <div className="simple-section-title">
            <span className="section-index">03</span>
            <div>
              <h2>Here to help.</h2>
              <p>
                Information and support
                <br />
                for JAC owners.
              </p>
            </div>
          </div>
          <Accordion className="simple-support">
            {support.map(([title, body]) => (
              <AccordionItem key={title} value={title}>
                <AccordionTrigger>{title}</AccordionTrigger>
                <AccordionContent>
                  <p>{body}</p>
                  <a
                    className="inline-action"
                    href="#contact"
                    onClick={() => enquire(title)}
                  >
                    Contact the team <ArrowUpRight size={15} />
                  </a>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
        <section className="simple-contact" id="contact">
          <div>
            <p className="eyebrow">LET’S TALK</p>
            <h2>
              What can we
              <br />
              help you with?
            </h2>
            <p>Choose what you need and leave your details.</p>
            <span className="simple-demo-note">
              Demo form · details are not sent or saved.
            </span>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="enquiry-form"
          >
            <label>
              I'm interested in
              <select
                value={interest}
                onChange={(e) => {
                  setInterest(e.target.value);
                  setSent(false);
                }}
              >
                {Array.from(
                  new Set([
                    interest,
                    'General enquiry',
                    'Pricing',
                    'Test drive',
                    'Find a dealer',
                    'Brochure',
                    'JAC T9',
                    'Hunter PHEV',
                    'Fleet enquiry',
                    'Servicing & ownership',
                    'Parts & accessories',
                  ]),
                ).map((value) => (
                  <option key={value}>{value}</option>
                ))}
              </select>
            </label>
            <div className="form-row">
              <label>
                Your name
                <input
                  name="name"
                  autoComplete="name"
                  required
                  placeholder="Full name"
                />
              </label>
              <label>
                Email address
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                  placeholder="you@company.com.au"
                />
              </label>
            </div>
            <Button type="submit" className="btn btn-primary">
              {sent ? (
                <>
                  <Check size={16} />
                  Demo enquiry complete
                </>
              ) : (
                <>
                  Send enquiry
                  <ArrowRight size={16} />
                </>
              )}
            </Button>
            <p role="status" className="form-status">
              {sent
                ? 'Thank you. This is a demo — your details have not been sent or saved.'
                : '\u00a0'}
            </p>
          </form>
        </section>
      </main>
      <footer className="simple-footer">
        <a href="#top" className="brand">
          <strong>JAC</strong>
          <span>MOTORS</span>
        </a>
        <span>© {new Date().getFullYear()} JAC Motors · Homepage concept</span>
        <div>
          <a href="/visual">
            Compare image-led version <ArrowUpRight size={14} />
          </a>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}
