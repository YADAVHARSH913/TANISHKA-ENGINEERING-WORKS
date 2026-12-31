import SectionLink from './SectionLink';
import { buildWhatsAppHref } from '../utils/site';

export default function Footer({ company }) {
  const year = new Date().getFullYear();
  const waChat = buildWhatsAppHref(
    company.whatsappNumber,
    'Hello Tanishka Engineering Works, I have a machining inquiry.',
  );

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <strong>
            {company.name} {company.subName}
          </strong>
          <span className="footer-muted">Precision machining & fabrication — Bhiwadi, Rajasthan</span>
          <p className="footer-muted">{company.fullAddress}</p>
        </div>

        <nav className="footer-nav" aria-label="Footer">
          <SectionLink to="#home">Home</SectionLink>
          <SectionLink to="#workshop">Photos</SectionLink>
          <SectionLink to="#services">Services</SectionLink>
          <SectionLink to="#projects">Our Work</SectionLink>
          <SectionLink to="#about">Workshop</SectionLink>
          <SectionLink to="#contact">Contact</SectionLink>
        </nav>

        <div className="footer-contact">
          <a href={`tel:${company.phoneLink}`}>{company.phoneDisplay}</a>
          <a href={waChat} target="_blank" rel="noopener noreferrer">
            WhatsApp {company.whatsappDisplay}
          </a>
          <a href={`mailto:${company.email}`}>{company.email}</a>
          <span>{company.workingHours}</span>
        </div>
      </div>
      <div className="container">
        <p className="footer-copy">
          &copy; {year} {company.name} {company.subName}. All rights reserved.
          <span className="footer-credit">Website by Harsh</span>
        </p>
      </div>
    </footer>
  );
}
