export default function Services({ services, intro }) {
  return (
    <section id="services" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">What We Do</span>
          <h2>Core Machining & Workshop Capabilities</h2>
          <p>{intro}</p>
        </div>

        <div className="cards-grid">
          {services.map((s) => (
            <article key={s.title} className="card">
              <div className="card-icon">
                <i className={s.icon} aria-hidden="true" />
              </div>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}