import SectionLink from './SectionLink';
import { resolveImage } from '../utils/site';

export default function Hero({ company, metrics, heroImage }) {
  const bg = resolveImage(heroImage);

  return (
    <section
      id="home"
      className="hero"
      style={{ '--hero-bg': `url("${bg}")` }}
      aria-label="Home"
    >
      <div className="hero-glow" aria-hidden="true" />
      <div className="container relative-z">
        <div className="hero-content">
          <div className="badge">
            <span className="dot" aria-hidden="true" />
            <span>{company.tagline}</span>
          </div>
          <h1>
            {company.heroTitle} <br />
            <span className="highlight">{company.heroHighlight}</span>
          </h1>
          <p>{company.heroDescription}</p>
          <div className="hero-buttons">
            <SectionLink to="#contact" className="btn-primary">
              <span>Request Custom Quote</span>
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </SectionLink>
            <SectionLink to="#projects" className="btn-secondary">
              <i className="fa-solid fa-layer-group" aria-hidden="true" />
              <span>View Our Work</span>
            </SectionLink>
          </div>
        </div>

        <div className="metrics-grid">
          {metrics.map((m) => (
            <div key={m.label} className="metric-item">
              <h3 className={m.highlight ? 'highlight' : undefined}>{m.value}</h3>
              <p>{m.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}