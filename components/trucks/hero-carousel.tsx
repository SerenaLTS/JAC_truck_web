'use client';

import { useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

const slides = [0, 1, 2];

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
    }, 5000);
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
          {slides.map((index) => (
            <div
              className="truck-photo-hero"
              key={index}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of 3`}
              aria-hidden={index !== selected}
            >
              <img
                className="truck-photo-hero-image"
                src="/images/banner.png"
                alt="White JAC electric truck at an Australian port"
                width={512}
                height={213}
                fetchPriority={index === 0 ? 'high' : 'auto'}
                loading="eager"
                draggable={false}
              />
              <div className="truck-photo-hero-content">
                {index === 0 ? (
                  <h1>The electric truck with serious range</h1>
                ) : (
                  <h2>The electric truck with serious range</h2>
                )}
                <p>
                  The EV truck you can drive on a car licence - Launching early
                  2027
                </p>
                <a
                  className="btn btn-primary"
                  href="/models"
                  tabIndex={index === selected ? 0 : -1}
                >
                  Explore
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
        {slides.map((index) => (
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
