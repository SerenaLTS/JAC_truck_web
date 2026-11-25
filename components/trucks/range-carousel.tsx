'use client';

import { useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// Five copies of the supplied image for layout review; one model page.
const slides = [0, 1, 2, 3, 4];

export function TruckRangeCarousel() {
  const [viewport, api] = useEmblaCarousel({
    loop: true,
    align: 'center',
    slidesToScroll: 1,
  });
  const [selected, setSelected] = useState(0);
  useEffect(() => {
    if (!api) return;
    const update = () => setSelected(api.selectedScrollSnap());
    update();
    api.on('select', update).on('reInit', update);
    return () => {
      api.off('select', update).off('reInit', update);
    };
  }, [api]);
  const goTo = (index: number) => {
    api?.scrollTo(
      (index + slides.length) % slides.length,
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    );
  };
  return (
    <section
      className="truck-range-carousel"
      aria-labelledby="truck-range-title"
      aria-roledescription="carousel"
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          goTo(selected + (event.key === 'ArrowLeft' ? -1 : 1));
        }
      }}
    >
      <h2 id="truck-range-title">The JAC Truck Range</h2>
      <div className="truck-range-stage">
        <div className="truck-range-viewport" ref={viewport}>
          <div className="truck-range-track">
            {slides.map((index) => (
              <div
                className="truck-range-slide"
                key={index}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of 5`}
              >
                <a
                  href="/models"
                  aria-label={`Explore N45EV / N65EV, slide ${index + 1} of 5`}
                >
                  <img
                    src="/images/truck-range.png"
                    alt="JAC N45/65 electric truck, front view"
                    width={512}
                    height={512}
                    loading="lazy"
                    draggable={false}
                  />
                </a>
              </div>
            ))}
          </div>
        </div>
        <button
          type="button"
          className="truck-range-control truck-range-prev"
          onClick={() => goTo(selected - 1)}
          aria-label="Previous truck slide"
        >
          <ChevronLeft aria-hidden="true" />
        </button>
        <button
          type="button"
          className="truck-range-control truck-range-next"
          onClick={() => goTo(selected + 1)}
          aria-label="Next truck slide"
        >
          <ChevronRight aria-hidden="true" />
        </button>
      </div>
      <div className="truck-range-dots" aria-label="Choose truck slide">
        {slides.map((index) => (
          <button
            type="button"
            key={index}
            aria-label={`Go to truck slide ${index + 1}`}
            aria-current={selected === index ? 'true' : undefined}
            onClick={() => goTo(index)}
          >
            <span />
          </button>
        ))}
      </div>
      <span className="sr-only" aria-live="polite" aria-atomic="true">
        Slide {selected + 1} of 5
      </span>
    </section>
  );
}
