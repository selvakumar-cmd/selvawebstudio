import { STUDIO_DATA } from "../data/studioData";

export default function Services({ sectionNum = "01" }) {
  return (
    <section id="services" className="section">
      <div className="container">
        <div className="section-header section-header--split">
          <div>
            <span className="eyebrow">{sectionNum} — Capabilities</span>
            <h2 className="section-title">
              Everything your brand needs, engineered{" "}
              <span className="serif-italic">without clutter.</span>
            </h2>
          </div>
          <p className="section-subtitle">
            Sharp editorial design paired with production software—so your website books
            appointments, organizes orders, and lasts beyond trends.
          </p>
        </div>

        <div className="atelier-service-list">
          {STUDIO_DATA.services.map((srv) => (
            <article key={srv.id} className="atelier-service-row">
              <div className="atelier-srv-index">{srv.number}</div>
              <div className="atelier-srv-main">
                <h3 className="service-title">{srv.title}</h3>
                <p className="service-desc">{srv.description}</p>
                <p className="service-ideal">Ideal for: {srv.idealFor}</p>
              </div>
              <ul className="atelier-srv-deliverables">
                {srv.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
