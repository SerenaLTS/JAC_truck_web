'use client';

import { useEffect, useRef } from 'react';

const milestones = [
  { value: '1964', text: 'JAC established.' },
  { value: '130+', text: 'Countries and regions reached.' },
  {
    value: '#1',
    text: 'China’s exporter of mid-to-high-end light trucks in 2025, 18 years running.',
  },
  {
    value: '2027',
    text: 'A new era for JAC Trucks in Australia, launching the N45EV and N65 EV.',
  },
];

export function TruckHistoryPanel() {
  const panel = useRef<HTMLElement>(null);
  useEffect(() => {
    const element = panel.current;
    if (
      !element ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.15) {
          element.dataset.reveal = 'visible';
        } else if (!entry.isIntersecting) {
          element.dataset.reveal = 'pending';
        }
      },
      { threshold: [0, 0.15] },
    );
    element.dataset.reveal = 'pending';
    observer.observe(element);
    return () => {
      observer.disconnect();
      delete element.dataset.reveal;
    };
  }, []);

  return (
    <section
      ref={panel}
      className="truck-history-panel"
      aria-labelledby="truck-history-title"
    >
      <div className="truck-history-heading">
        <div>
          <p className="truck-history-eyebrow">PROVEN ON THE WORLD STAGE.</p>
          <h2 id="truck-history-title">
            Six decades of building trucks. Backed in Australia by a local team.
          </h2>
        </div>
        <a className="truck-history-link" href="/about">
          JAC History
        </a>
      </div>
      <ol className="truck-history-timeline">
        <svg className="truck-history-flow" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M 50 0 V 25 H 20 V 50 H 80 V 75 H 20 V 100" />
        </svg>
        {milestones.map((milestone) => (
          <li key={milestone.value}>
            <span className="truck-history-node" aria-hidden="true" />
            <div className="truck-history-milestone">
              <h3>{milestone.value}</h3>
              <p>{milestone.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
