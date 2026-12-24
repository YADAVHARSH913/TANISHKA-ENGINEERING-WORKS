import SectionLink from './SectionLink';

export default function Footer({ company }) {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <strong>
            {company.name} {company.subName}
          </strong>
          <span className="footer-muted">Precision machining & fabrication — Bhiwadi, Rajasthan</span>
        </div>
        <nav className="footer-nav" aria-label="Footer">
          <SectionLink to="#home">Home</SectionLink>
          <SectionLink to="#services">Services</SectionLink>
          <SectionLink to="#projects">Our Work</SectionLink>
          <SectionLink to="#about">Workshop</SectionLink>
          <SectionLink to="#contact">Contact</SectionLink>
        </nav>
        <p className="footer-copy">
          &copy; {year} {company.name} {company.subName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}