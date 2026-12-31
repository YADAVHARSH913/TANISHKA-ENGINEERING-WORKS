import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import SectionLink from './SectionLink';
import { resolveImage } from '../utils/site';

export default function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;
    const prev = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    closeRef.current?.focus();
    scrollRef.current?.scrollTo(0, 0);

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
      if (prev && typeof prev.focus === 'function') prev.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  const modal = (
    <div
      className="modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-img">
          <img src={resolveImage(project.image)} alt={project.title} />
          <button
            type="button"
            ref={closeRef}
            className="modal-close"
            aria-label="Close project details"
            onClick={onClose}
          >
            <i className="fa-solid fa-xmark" aria-hidden="true" />
          </button>
        </div>

        <div ref={scrollRef} className="modal-scroll" tabIndex={-1}>
          <div className="modal-body">
            <span className="section-tag">{project.machine}</span>
            <h3 id="modal-title">{project.title}</h3>
            <div className="modal-specs">{project.specs}</div>
            <p className="modal-desc">{project.fullDesc}</p>
          </div>
        </div>

        <div className="modal-actions">
          <button type="button" className="btn-secondary btn-sm" onClick={onClose}>
            Close
          </button>
          <SectionLink to="#contact" className="btn-primary btn-sm" onAfterNavigate={onClose}>
            Inquire Similar Job
          </SectionLink>
        </div>
      </div>
    </div>
  );

  return createPortal(modal, document.body);
}