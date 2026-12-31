export default function About({ company, machinery, highlights, intro }) {
  return (
    <section id="about" className="studio-section about-studio">
      <div className="container">
        <div className="about-layout">
          {/* Left: Editorial Narrative & Pillars */}
          <div className="about-left reveal">
            <span className="label-kicker">
              Why {company.name} {company.subName}
            </span>
            <h2 className="about-heading">
              Workshop handling backed by <span className="amber-text">25 years of maintenance experience.</span>
            </h2>
            <p className="about-copy">{intro}</p>

            <div className="about-pillars">
              {highlights.map((item, idx) => (
                <div key={item.title} className="pillar-row">
                  <span className="pillar-index">{String(idx + 1).padStart(2, '0')}</span>
                  <div className="pillar-content">
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Floor Ledger Card */}
          <div className="about-right reveal">
            <div className="ledger-card">
              <div className="ledger-head">
                <div className="ledger-title">
                  <i className="fa-solid fa-screwdriver-wrench" aria-hidden="true" />
                  <h3>In-House Machinery</h3>
                </div>
                <span className="ledger-badge">
                  <span className="pulse-dot" /> Live Floor
                </span>
              </div>

              <ul className="ledger-list">
                {machinery.map((item) => (
                  <li key={item.name} className="ledger-item">
                    <div className="ledger-name">
                      <span className="ledger-dot" aria-hidden="true" />
                      <span>{item.name}</span>
                    </div>
                    <strong>{item.capability}</strong>
                  </li>
                ))}
              </ul>

              <div className="ledger-foot">
                <span>All industrial metals handled: MS, EN8, EN24, Cast Iron, Brass &amp; Aluminium</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}