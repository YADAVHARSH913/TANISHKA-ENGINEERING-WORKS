export default function About({ company, machinery, highlights, intro }) {
  return (
    <section id="about" className="section">
      <div className="container about-grid">
        <div>
          <span className="section-tag">
            Why {company.name} {company.subName}
          </span>
          <h2>Skilled Craftsmanship & Precision Machinery</h2>
          <p className="about-desc">{intro}</p>

          <div className="checklist">
            {highlights.map((item) => (
              <div key={item.title} className="check-item">
                <div className="check-icon">
                  <i className="fa-solid fa-check" aria-hidden="true" />
                </div>
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="machinery-box">
          <div className="machinery-header">
            <i className="fa-solid fa-screwdriver-wrench" aria-hidden="true" />
            <h3>In-House Workshop Machinery</h3>
          </div>
          <ul className="machinery-list">
            {machinery.map((item) => (
              <li key={item.name}>
                <span>
                  <i className="fa-solid fa-circle-dot list-dot" aria-hidden="true" /> {item.name}
                </span>
                <strong>{item.capability}</strong>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}