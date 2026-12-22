'use client';

import { useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

const slides = [
  {
    image: 'https://imagedelivery.net/86Mp4zXfIaJ0UYDILYNrMw/4228f7b8-6c33-4af0-7a1a-899118aefd00/public',
    mobileImage: '/images/Mobile/Banner-1.png',
    alt: 'White JAC electric truck at an Australian port',
    headline: 'The Electric Truck Built for Fleets.',
    description:
      'The JAC N45 EV and N65 EV. One electric platform, two GVM options. Launching early 2027.',
    button: 'Explore',
    href: '/models',
  },
  {
    image: 'https://imagedelivery.net/86Mp4zXfIaJ0UYDILYNrMw/9473ed8e-d43c-421a-fff2-f19f58952500/public',
    mobileImage: '/images/Mobile/banner-2.png',
    alt: 'JAC electric truck',
    headline: 'Choose your weight class.',
    description:
      'Drive the 4.5t N45EV on a car licence. Or step up to the 6.5t N65EV on a Light Rigid licence.',
    button: 'Explore Models',
    href: '/models',
  },
  {
    image: 'https://imagedelivery.net/86Mp4zXfIaJ0UYDILYNrMw/08cb927f-6a88-4998-c30b-cf07d29bff00/public',
    mobileImage: '/images/Mobile/banner-3.png',
    alt: 'JAC electric truck for fleet operations',
    headline: 'Early Fleet Loans and Evaluations are on.',
    description:
      'Pre-orders open. Talk to the JAC Trucks team about your fleet.',
    button: 'Start the Conversation',
    href: '/contact?tab=fleet-evaluation',
  },
];

export function TruckHeroCarousel() {
  const [viewport, api] = useEmblaCarousel({ loop: true, duration: 35 });
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [reduced, setReduced] = useState(true);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!api) return;
    const update = () => setSelected(api.selectedScrollSnap());
    update();
    api.on('select', update).on('reInit', update);
    return () => {
      api.off('select', update).off('reInit', update);
    };
  }, [api]);

  useEffect(() => {
    if (!api || paused || hovered || reduced) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) api.scrollNext();
    }, 7000);
    return () => window.clearInterval(timer);
  }, [api, paused, hovered, reduced, selected]);

  const goTo = (index: number) => api?.scrollTo((index + 3) % 3, reduced);

  return (
    <section
      className="truck-hero-carousel"
      aria-label="JAC electric truck highlights"
      aria-roledescription="carousel"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setPaused(true)}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          goTo(selected + (event.key === 'ArrowLeft' ? -1 : 1));
        }
      }}
    >
      <div className="truck-hero-viewport" ref={viewport}>
        <div className="truck-hero-track">
          {slides.map((slide, index) => (
            <div
              className="truck-photo-hero"
              data-slide-index={index}
              key={index}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of 3`}
              aria-hidden={index !== selected}
            >
              <picture className="truck-photo-hero-picture">
                <source media="(max-width: 800px)" srcSet={slide.mobileImage} />
                <img
                  className="truck-photo-hero-image"
                  src={slide.image}
                  alt={slide.alt}
                  width={512}
                  height={213}
                  fetchPriority={index === 0 ? 'high' : 'auto'}
                  loading="eager"
                  draggable={false}
                />
              </picture>
              <div className="truck-photo-hero-content">
                {index === 0 ? (
                  <h1>{slide.headline}</h1>
                ) : (
                  <h2>{slide.headline}</h2>
                )}
                <p>{slide.description}</p>
                <a
                  className="btn btn-primary"
                  href={slide.href}
                  tabIndex={index === selected ? 0 : -1}
                >
                  {slide.button}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
      <button
        className="truck-hero-arrow truck-hero-prev"
        type="button"
        onClick={() => goTo(selected - 1)}
        aria-label="Previous banner"
      >
        <ChevronLeft aria-hidden="true" />
      </button>
      <button
        className="truck-hero-arrow truck-hero-next"
        type="button"
        onClick={() => goTo(selected + 1)}
        aria-label="Next banner"
      >
        <ChevronRight aria-hidden="true" />
      </button>
      <div className="truck-hero-pagination">
        {slides.map((slide, index) => (
          <button
            type="button"
            key={index}
            aria-label={`Show banner ${index + 1}`}
            aria-current={selected === index ? 'true' : undefined}
            onClick={() => goTo(index)}
          >
            <span />
          </button>
        ))}
        {!reduced && (
          <button
            type="button"
            onClick={() => setPaused(!paused)}
            aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
          >
            {paused ? (
              <Play size={16} aria-hidden="true" />
            ) : (
              <Pause size={16} aria-hidden="true" />
            )}
          </button>
        )}
      </div>
    </section>
  );
}
