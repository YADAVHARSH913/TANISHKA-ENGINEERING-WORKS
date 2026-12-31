import { useMemo, useState } from 'react';
import { resolveImage } from '../utils/site';
import ProjectModal from './ProjectModal';

const FILTERS = [
  { id: 'all', label: 'All Machines' },
  { id: 'lathe', label: 'Lathe & Milling' },
  { id: 'slotter', label: 'Slotter & Grinding' },
  { id: 'fabrication', label: 'Fabrication' },
];

export default function Projects({ projects, intro }) {
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);

  const visible = useMemo(
    () => projects.filter((p) => filter === 'all' || p.category === filter),
    [projects, filter],
  );

  const open = (project) => setSelected(project);
  const close = () => setSelected(null);

  return (
    <section id="projects" className="section section-alt">
      <div className="container">
        <div className="projects-top reveal">
          <div>
            <span className="section-tag">Our Portfolio</span>
            <h2>Workshop & Machining Gallery</h2>
            {intro && <p className="projects-intro">{intro}</p>}
          </div>

          <div className="filter-buttons" role="group" aria-label="Filter portfolio by work type">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                className={`filter-btn${filter === f.id ? ' active' : ''}`}
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {visible.length === 0 && (
          <p className="empty-state" role="status">
            No items match this category. Please select another filter or choose &quot;All Machines&quot;.
          </p>
        )}

        <div className="cards-grid" id="projects-grid">
          {visible.map((p) => (
            <article
              key={p.id}
              className="project-card reveal"
              tabIndex={0}
              role="button"
              aria-label={`View details: ${p.title}`}
              onClick={() => open(p)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  open(p);
                }
              }}
            >
              <div className="project-img">
                <img
                  src={resolveImage(p.image)}
                  alt={p.title}
                  loading="lazy"
                  decoding="async"
                />
                <div className="project-overlay" aria-hidden="true" />
                <span className="project-badge">{p.machine}</span>
              </div>
              <div className="project-body">
                <h3>{p.title}</h3>
                <p>{p.shortDesc}</p>
                <span className="project-link">
                  View Specifications{' '}
                  <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectModal project={selected} onClose={close} />
    </section>
  );
}