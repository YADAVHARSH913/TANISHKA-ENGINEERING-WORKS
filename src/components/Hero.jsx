import { useEffect, useState } from 'react';
import SectionLink from './SectionLink';
import { resolveImage } from '../utils/site';

const CHIPS = ['Lathe Turning', 'Slotting', 'Milling', 'Surface Grinding', 'Fabrication'];

export default function Hero({ company, metrics, heroSlides = [], heroImage }) {
  const slides = heroSlides.length
    ? heroSlides
    : [{ image: heroImage, alt: 'Tanishka Engineering Works workshop' }];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return undefined;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  return (
    <section id="home" className="hero-studio" aria-label="Home">
      <div className="hero-ambient" aria-hidden="true" />
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="hero-orb hero-orb-a" aria-hidden="true" />
      <div className="hero-orb hero-orb-b" aria-hidden="true" />
      <div className="container relative-z">
        <div className="hero-split">
          <div className="hero-copy-block reveal">
            <div className="hero-eyebrow">
              <span className="hero-live-dot" aria-hidden="true" />
              <span>{company.tagline}</span>
            </div>
            <h1 className="hero-title">
              {company.heroTitle}
              <br />
              <span className="highlight">{company.heroHighlight}</span>
            </h1>
            <p className="hero-desc">{company.heroDescription}</p>
            <div className="hero-chips">
              {CHIPS.map((chip) => (
                <span key={chip} className="hero-chip">
                  {chip}
                </span>
              ))}
            </div>
            <div className="hero-cta-row">
              <SectionLink to="#contact" className="btn-hero-primary">
                <span>Request Custom Quote</span>
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </SectionLink>
              <SectionLink to="#workshop" className="btn-hero-secondary">
                <i className="fa-solid fa-images" aria-hidden="true" />
                <span>See The Workshop</span>
              </SectionLink>
            </div>
          </div>

          <div className="hero-visual reveal">
            <div className="hero-frame">
              {slides.map((slide, i) => (
                <img
                  key={slide.image}
                  src={resolveImage(slide.image)}
                  alt={slide.alt}
                  className={`hero-slide${i === index ? ' active' : ''}`}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                />
              ))}
              <div className="hero-frame-overlay" aria-hidden="true" />
              <div className="hero-float-top">
                <span className="float-dot" aria-hidden="true" />
                {slides[index]?.label || 'Bhiwadi Workshop'}
              </div>
              <div className="hero-float-bottom">
                <div>
                  <small>Job work from</small>
                  <strong>Drawing, sample or sketch</strong>
                </div>
                <div className="float-icon" aria-hidden="true">
                  <i className="fa-solid fa-ruler-combined" />
                </div>
              </div>
              <div className="hero-progress" aria-hidden="true">
                {slides.map((slide, i) => (
                  <span key={slide.image} className={i === index ? 'active' : ''} />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="hero-metrics-bar reveal">
          {metrics.map((m) => (
            <div key={m.label} className="hero-metric">
              <h3 className={m.highlight ? 'highlight' : undefined}>{m.value}</h3>
              <p>{m.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
