import { useEffect, useState } from 'react';
import SectionLink from './SectionLink';

const NAV = [
  { to: '#home', label: 'Home' },
  { to: '#workshop', label: 'Photos' },
  { to: '#services', label: 'Services' },
  { to: '#projects', label: 'Our Work' },
  { to: '#about', label: 'Workshop' },
];

export default function Navbar({ company, activeSection }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    return () => document.body.classList.remove('menu-open');
  }, [open]);

  const closeMenu = () => setOpen(false);

  const linkClass = (to) => {
    const id = to.replace('#', '');
    return activeSection === id ? 'nav-active' : '';
  };

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <SectionLink to="#home" className="logo" onAfterNavigate={closeMenu}>
          <div className="logo-icon">
            <i className="fa-solid fa-gears" aria-hidden="true" />
          </div>
          <div>
            <span className="logo-title">{company.name}</span>
            <span className="logo-sub">{company.subName}</span>
          </div>
        </SectionLink>

        <nav
          className={`nav-links${open ? ' show' : ''}`}
          id="nav-links"
          aria-label="Main"
        >
          {open && (
            <button
              type="button"
              className="nav-overlay-dismiss"
              aria-label="Close menu"
              onClick={closeMenu}
            />
          )}
          <div className="nav-links-inner">
            {NAV.map((item) => (
              <SectionLink
                key={item.to}
                to={item.to}
                className={linkClass(item.to)}
                onAfterNavigate={closeMenu}
              >
                {item.label}
              </SectionLink>
            ))}
            <SectionLink
              to="#contact"
              className="btn-primary btn-sm"
              onAfterNavigate={closeMenu}
            >
              Get a Quote <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </SectionLink>
          </div>
        </nav>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen((v) => !v)}
        >
          <i className={`fa-solid fa-bars${open ? ' hidden' : ''}`} aria-hidden="true" />
          <i className={`fa-solid fa-xmark${open ? '' : ' hidden'}`} aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}