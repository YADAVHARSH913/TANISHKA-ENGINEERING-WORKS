import { useEffect, useState } from 'react';
import { resolveImage } from '../utils/site';

export default function Slideshow({ slides = [], intro }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (slides.length < 2 || paused) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  if (!slides.length) return null;

  const current = slides[index];
  const go = (next) => setIndex((next + slides.length) % slides.length);

  return (
    <section
      id="workshop"
      className="workshop-gallery"
      aria-label="Workshop photos"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="container">
        <div className="workshop-gallery-head reveal">
          <span className="section-tag">Inside The Workshop</span>
          <h2>Gate, machines, and the Bhiwadi floor</h2>
          {intro && <p>{intro}</p>}
        </div>

        <div className="workshop-gallery-stage reveal">
          <figure className="workshop-gallery-main">
            <img
              key={current.image}
              src={resolveImage(current.image)}
              alt={current.title}
            />
            <figcaption>
              <span>{current.kicker}</span>
              <strong>{current.title}</strong>
              <p>{current.caption}</p>
            </figcaption>
          </figure>

          <div className="workshop-gallery-side">
            <div className="workshop-meta">
              <span>
                {String(index + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
              </span>
              <strong>{current.kicker}</strong>
            </div>
            <h3>{current.title}</h3>
            <p>{current.caption}</p>
            <div className="workshop-controls">
              <button type="button" className="story-nav" onClick={() => go(index - 1)} aria-label="Previous workshop photo">
                <i className="fa-solid fa-arrow-left" aria-hidden="true" />
              </button>
              <button type="button" className="story-nav" onClick={() => go(index + 1)} aria-label="Next workshop photo">
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </button>
            </div>
            <div className="workshop-thumbs" role="tablist" aria-label="Workshop photo thumbnails">
              {slides.map((slide, i) => (
                <button
                  key={slide.image}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  className={`workshop-thumb${i === index ? ' active' : ''}`}
                  onClick={() => setIndex(i)}
                >
                  <img src={resolveImage(slide.image)} alt="" loading="lazy" decoding="async" />
                  <span>{slide.title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
