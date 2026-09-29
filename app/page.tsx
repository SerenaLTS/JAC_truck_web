'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X, ArrowRight, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion';

const benefits = [
  [
    'Built around your business',
    'Ready for the working day.',
    'From the first delivery to the last job of the day, discover practical vehicles designed to work as hard as you do. Find a fleet solution that suits your people, your business and your next step.',
  ],
  [
    'JAC All Roads Assurance',
    'Confidence for the road ahead.',
    'Explore vehicle ownership support, servicing and roadside assistance with the JAC team.',
  ],
  [
    'Support that keeps you moving',
    'Your business doesn’t stand still.',
    'Talk to our team about service support and fleet requirements, with a focus on keeping your business moving.',
  ],
  [
    'Genuine accessories',
    'Make it yours.',
    'Find practical accessories and tailored vehicle solutions for your everyday work.',
  ],
  [
    'A local team, on your side',
    'A conversation makes the difference.',
    'Connect with the JAC team to discuss your vehicles, your work and the right solution for your fleet.',
  ],
];
const solutions = [
  [
    'Individual',
    'A vehicle for your work and your weekends. Explore options that fit the way you drive.',
  ],
  [
    'SME Fleet',
    'Build a fleet that grows with your business, with practical vehicles and personal support.',
  ],
  [
    'National Fleet',
    'A considered approach to larger fleets, from vehicle selection to ongoing support.',
  ],
  [
    'Government Fleet',
    'Discover vehicle solutions for the everyday needs of your department or organisation.',
  ],
  [
    'Not-for-Profit Fleet',
    'Keep your people moving and your organisation focused on the work that matters.',
  ],
];

export default function Home() {
  const pageRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = pageRef.current;
    if (!root || !('IntersectionObserver' in window)) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const animations = new Set<Animation>();
    let observer: IntersectionObserver | undefined;
    const setup = () => {
      observer?.disconnect();
      animations.forEach((animation) => animation.cancel());
      animations.clear();
      if (preference.matches) return;
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(({ target, isIntersecting }) => {
            if (!isIntersecting) return;
            observer?.unobserve(target);
            const siblings = Array.from(target.parentElement?.children ?? []);
            const stagger = target.matches(
              '.solution, .story, .partner-grid > article',
            )
              ? (siblings.indexOf(target) % 3) * 85
              : 0;
            const animation = target.animate(
              [
                { opacity: 0, transform: 'translateY(24px)' },
                { opacity: 1, transform: 'translateY(0)' },
              ],
              {
                duration: 650,
                delay: stagger,
                easing: 'cubic-bezier(.22,1,.36,1)',
                fill: 'backwards',
              },
            );
            animations.add(animation);
            animation.onfinish = () => animations.delete(animation);
          });
        },
        { threshold: 0.08 },
      );
      root
        .querySelectorAll(
          '.intro > .container, .gallery, .section-heading, #benefits h2, .benefits-grid, .partner-grid > article, .model-row, .solution, .test-drive > .container, .story, .contact-grid > div, .enquiry-form',
        )
        .forEach((element) => observer?.observe(element));
    };
    setup();
    preference.addEventListener('change', setup);
    return () => {
      observer?.disconnect();
      animations.forEach((animation) => animation.cancel());
      preference.removeEventListener('change', setup);
    };
  }, []);
  const [menu, setMenu] = useState(false);
  const [sent, setSent] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const go = () =>
    document
      .getElementById('contact')
      ?.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'instant'
          : 'smooth',
      });
  return (
    <>
      <div className="announcement">JAC. Built for the road ahead.</div>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="JAC Motors home">
          <strong>JAC</strong>
          <span>MOTORS</span>
        </a>
        <nav
          className={menu ? 'main-nav is-open' : 'main-nav'}
          aria-label="Main navigation"
        >
          {[
            ['Models', 'models'],
            ['Offers', 'solutions'],
            ['Accessories', 'benefits'],
            ['Owners', 'benefits'],
            ['Fleet', 'fleet'],
            ['About', 'about'],
          ].map(([label, id]) => (
            <a key={label} href={`#${id}`} onClick={() => setMenu(false)}>
              {label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <a className="btn btn-red btn-small" href="#contact">
            Book a test drive
          </a>
          <a
            className="btn btn-outline-light btn-small dealer-link"
            href="#contact"
          >
            Enquire
          </a>
          <Button
            className="menu-toggle"
            variant="ghost"
            aria-label={menu ? 'Close menu' : 'Open menu'}
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </Button>
        </div>
      </header>
      <main id="home" ref={pageRef}>
        <section className="hero" aria-label="JAC Fleet, ready for business">
          <picture>
            <source media="(max-width: 600px)" srcSet="/images/hero.webp" />
            <img
              src="/images/hero-fleet-desktop.webp"
              alt="White JAC ute at a working quarry, with JAC Fleet branding"
              fetchPriority="high"
            />
          </picture>
        </section>
        <section className="section intro" id="fleet">
          <div className="container narrow">
            <p className="eyebrow">YOUR BUSINESS. OUR DRIVE.</p>
            <h1>Drive Your Business Further.</h1>
            <p>
              A working partner for every day. Discover a fleet built around
              your business, with capable vehicles, practical solutions and a
              team ready to help you move forward.
            </p>
            <p>
              From the jobsite to the open road, make your next move with JAC.
            </p>
            <a className="btn btn-outline" href="#contact">
              Contact the JAC Fleet Team <ArrowUpRight size={14} />
            </a>
          </div>
        </section>
        <section className="container gallery" aria-label="JAC at work">
          <img
            className="gallery-a"
            src="/images/fleet-gallery-1.webp"
            alt="JAC ute ready for a day at work"
          />
          <img
            className="gallery-b"
            src="/images/fleet-gallery-5.webp"
            alt="JAC ute out on the open road"
          />
          <img
            className="gallery-c"
            src="/images/fleet-gallery-3.webp"
            alt="JAC rear seat interior"
          />
          <img
            className="gallery-d"
            src="/images/fleet-gallery-4.webp"
            alt="JAC dashboard and driving controls"
          />
        </section>
        <section className="section surface" id="benefits">
          <div className="container">
            <h2>Why Choose JAC for Your Fleet?</h2>
            <div className="benefits-grid">
              <Accordion defaultValue={['0']} className="benefits-list">
                {benefits.map(([title, subtitle, body], i) => (
                  <AccordionItem key={title} value={String(i)}>
                    <AccordionTrigger>{title}</AccordionTrigger>
                    <AccordionContent>
                      <h3>{subtitle}</h3>
                      <p>{body}</p>
                      <button className="text-link" onClick={go}>
                        Talk to our team <ArrowRight size={14} />
                      </button>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
              <div className="benefit-image">
                <img
                  src="/images/fleet-gallery-5.webp"
                  alt="JAC ute on an Australian road"
                  loading="lazy"
                />
                <span>READY FOR WHATEVER’S NEXT.</span>
              </div>
            </div>
          </div>
        </section>
        <section className="section" id="about">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">A DIFFERENT KIND OF PARTNER</p>
              <h2>
                Why It Pays to Work
                <br />
                with the Challenger.
              </h2>
              <p>
                Your business has its own challenges. We start by listening,
                then work with you to find a vehicle solution that makes sense.
              </p>
            </div>
            <div className="partner-grid">
              <article>
                <span className="partner-number">01 / PERSONAL SERVICE</span>
                <h3>A team that knows your business.</h3>
                <p>
                  One conversation can make a big difference. Our fleet team
                  takes the time to understand how you work, what your people
                  need and where you want to go.
                </p>
              </article>
              <article>
                <span className="partner-number">02 / PRACTICAL THINKING</span>
                <h3>Built around the real world.</h3>
                <p>
                  From choosing the right vehicle to planning for the road
                  ahead, we focus on the details that help your fleet work
                  better every day.
                </p>
              </article>
            </div>
          </div>
        </section>
        <section className="section surface" id="models">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">MEET YOUR NEXT WORKMATE</p>
              <h2>
                Building the Right Products
                <br />
                for Your Fleet.
              </h2>
              <p>
                Different businesses. Different roads. Discover the JAC range
                and find your fit.
              </p>
            </div>
            <article className="model-row">
              <div className="model-copy">
                <span className="eyebrow">DIESEL UTE</span>
                <h3>JAC T9</h3>
                <p>Ready to get down to business.</p>
                <ul>
                  <li>Confident, purposeful design</li>
                  <li>A practical tub for the working day</li>
                  <li>Comfort and technology for every journey</li>
                  <li>Accessories to suit your work</li>
                </ul>
                <a href="#contact" className="btn btn-red">
                  Explore the T9 <ArrowUpRight size={14} />
                </a>
              </div>
              <img
                src="/images/fleet-t9-diesel.webp"
                alt="JAC T9 diesel ute"
                loading="lazy"
              />
            </article>
            <article className="model-row reverse">
              <div className="model-copy">
                <span className="eyebrow">PLUG-IN HYBRID UTE</span>
                <h3>Hunter PHEV</h3>
                <p>A new direction for your next adventure.</p>
                <ul>
                  <li>Plug-in hybrid capability</li>
                  <li>Designed for work and life beyond it</li>
                  <li>A modern, connected cabin</li>
                  <li>Explore options for your fleet</li>
                </ul>
                <a href="#contact" className="btn btn-red">
                  Discover Hunter <ArrowUpRight size={14} />
                </a>
              </div>
              <img
                src="/images/fleet-hunter-phev.webp"
                alt="JAC Hunter PHEV ute"
                loading="lazy"
              />
            </article>
          </div>
        </section>
        <section className="section" id="solutions">
          <div className="container">
            <div className="section-heading">
              <h2>Solutions &amp; Competitive Pricing.</h2>
              <p>
                One vehicle or a whole fleet. Let’s find the right fit for your
                business.
              </p>
              <a className="btn btn-red" href="#contact">
                Speak with our Fleet Team
              </a>
            </div>
            <div className="solutions-grid">
              {solutions.map(([title, body], i) => (
                <article className="solution" key={title}>
                  <span className="card-number">0{i + 1}</span>
                  <h3>{title}</h3>
                  <p>{body}</p>
                  <a href="#contact">
                    Let’s talk <ArrowUpRight size={15} />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="test-drive">
          <div className="container">
            <p className="eyebrow">GET BEHIND THE WHEEL</p>
            <h2>Arrange a fleet test drive experience.</h2>
            <p>See how a JAC fits your working day. It starts with a drive.</p>
            <a href="#contact" className="btn btn-light">
              Schedule a fleet test drive <ArrowUpRight size={15} />
            </a>
          </div>
        </section>
        <section className="section">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">WORK. LIFE. EVERYTHING BETWEEN.</p>
              <h2>Made for the Road Ahead.</h2>
            </div>
            <div className="stories-grid">
              {[
                [
                  'fleet-gallery-1.webp',
                  'On the job',
                  'A workmate you can count on.',
                ],
                [
                  'fleet-gallery-4.webp',
                  'Inside JAC',
                  'Make yourself comfortable.',
                ],
                [
                  'fleet-gallery-5.webp',
                  'Beyond the everyday',
                  'Take the long way home.',
                ],
              ].map(([img, label, title]) => (
                <article className="story" key={label}>
                  <img src={`/images/${img}`} alt={title} loading="lazy" />
                  <div>
                    <span className="eyebrow">{label}</span>
                    <h3>{title}</h3>
                    <a href="#contact">
                      Discover JAC <ArrowUpRight size={15} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="section surface" id="contact">
          <div className="container contact-grid">
            <div>
              <p className="eyebrow">LET’S GET TO WORK</p>
              <h2>
                Your next chapter
                <br />
                starts here.
              </h2>
              <p>
                Tell us a little about your business and what you’re looking
                for.
              </p>
              <p className="demo-note">
                Demo enquiry form — no information is sent.
              </p>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="enquiry-form"
            >
              <div className="form-row">
                <label>
                  First name
                  <input
                    required
                    name="firstName"
                    autoComplete="given-name"
                    placeholder="First name"
                  />
                </label>
                <label>
                  Last name
                  <input
                    required
                    name="lastName"
                    autoComplete="family-name"
                    placeholder="Last name"
                  />
                </label>
              </div>
              <label>
                Email address
                <input
                  required
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="you@company.com.au"
                />
              </label>
              <label>
                What can we help with?
                <select name="interest">
                  <option>Arrange a test drive</option>
                  <option>Fleet pricing</option>
                  <option>JAC T9</option>
                  <option>Hunter PHEV</option>
                  <option>General enquiry</option>
                </select>
              </label>
              <Button type="submit" className="btn btn-red">
                {sent ? (
                  <>
                    <Check size={16} />
                    Demo enquiry complete
                  </>
                ) : (
                  <>
                    Send enquiry <ArrowRight size={16} />
                  </>
                )}
              </Button>
              <p role="status" className="form-status">
                {sent
                  ? 'Thanks! This is a preview only. Your details have not been sent or saved.'
                  : '\u00a0'}
              </p>
            </form>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="footer-utility">
          <span>Built for your business.</span>
          <a href="#models">Explore the range</a>
          <a href="#contact">
            Book a test drive <ArrowUpRight size={14} />
          </a>
        </div>
        <div className="container">
          <div className="newsletter">
            <h2>
              Newsletter Sign Up.
              <br />
              Stay in touch.
            </h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubscribed(true);
              }}
            >
              <label className="sr-only" htmlFor="newsletter-email">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                placeholder="Your email address"
                autoComplete="email"
              />
              <Button type="submit" className="btn btn-cream">
                {subscribed ? 'Thank you' : 'Subscribe'}
              </Button>
              <span role="status">
                {subscribed
                  ? 'Demo only — no subscription created.'
                  : 'Preview only. No emails will be sent.'}
              </span>
            </form>
          </div>
          <div className="footer-columns">
            {[
              ['Models', 'JAC T9', 'Hunter PHEV'],
              ['Fleet', 'Business solutions', 'Fleet support'],
              ['Accessories', 'Explore accessories', 'Make it your own'],
              ['Owners', 'Ownership support', 'Service enquiries'],
              ['About', 'Our story', 'Contact JAC'],
            ].map(([title, ...items]) => (
              <div key={title}>
                <h3>{title}</h3>
                {items.map((item) => (
                  <a
                    key={item}
                    href={title === 'Models' ? '#models' : '#contact'}
                  >
                    {item}
                  </a>
                ))}
              </div>
            ))}
          </div>
          <div className="footer-bottom">
            <a className="brand" href="#home">
              <strong>JAC</strong>
              <span>MOTORS</span>
            </a>
            <span>
              © {new Date().getFullYear()} JAC Motors. Homepage concept demo.
            </span>
            <a href="#home">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </>
  );
}
