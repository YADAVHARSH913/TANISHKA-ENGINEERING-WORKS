export default function TopBar({ company }) {
  return (
    <>
      <div className="mobile-call-bar">
        <a href={`tel:${company.phoneLink}`}>
          <i className="fa-solid fa-phone" aria-hidden="true" /> Call {company.phoneDisplay}
        </a>
      </div>
      <div className="top-bar">
        <div className="container top-bar-inner">
          <div className="info-group">
            <a
              href={company.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="top-bar-address"
              title="Open workshop location in Google Maps"
            >
              <i className="fa-solid fa-location-dot" aria-hidden="true" /> {company.topAddress}
            </a>
            <span>
              <i className="fa-solid fa-clock" aria-hidden="true" /> {company.workingHours}
            </span>
          </div>
          <div className="info-group">
            <a href={`tel:${company.phoneLink}`}>
              <i className="fa-solid fa-phone" aria-hidden="true" /> {company.phoneDisplay}
            </a>
            <a
              href={`https://wa.me/${company.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fa-brands fa-whatsapp" aria-hidden="true" /> WhatsApp
            </a>
            <a href={`mailto:${company.email}`}>
              <i className="fa-solid fa-envelope" aria-hidden="true" /> {company.email}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}