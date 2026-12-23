import { STUDIO_DATA } from "../data/studioData";
import { Reveal, TiltCard } from "./MotionPrimitives.jsx";

function ServiceMiniUI({ id }) {
  switch (id) {
    case "brand-websites":
      return (
        <div className="srv-mini-ui" aria-hidden="true">
          <div className="srv-ui-row">
            <span className="srv-ui-dot" />
            <span className="srv-ui-line srv-ui-line--short" />
            <span className="srv-ui-pill srv-ui-pill--ok">98/100</span>
          </div>
          <div className="srv-ui-grid2">
            <span className="srv-ui-block" />
            <span className="srv-ui-block srv-ui-block--accent" />
          </div>
        </div>
      );
    case "ecommerce-booking":
      return (
        <div className="srv-mini-ui" aria-hidden="true">
          <div className="srv-ui-row">
            <span className="srv-ui-label">Catalog</span>
            <span className="srv-ui-pill srv-ui-pill--accent">404+ Items</span>
          </div>
          <div className="srv-ui-slots">
            <span className="srv-ui-slot is-active">4:30 PM</span>
            <span className="srv-ui-slot">6:00 PM</span>
            <span className="srv-ui-slot">WA Book</span>
          </div>
        </div>
      );
    case "crm-portals":
      return (
        <div className="srv-mini-ui" aria-hidden="true">
          <div className="srv-ui-crm-row">
            <span>Order #1042</span>
            <span className="srv-ui-pill srv-ui-pill--ok">Paid</span>
          </div>
          <div className="srv-ui-crm-row">
            <span>Lead Brief</span>
            <span className="srv-ui-pill srv-ui-pill--accent">Synced</span>
          </div>
        </div>
      );
    case "ai-automation":
      return (
        <div className="srv-mini-ui" aria-hidden="true">
          <div className="srv-ui-pipeline">
            <span>WA</span>
            <span className="srv-ui-arrow">→</span>
            <span className="is-accent">AI</span>
            <span className="srv-ui-arrow">→</span>
            <span>CRM</span>
          </div>
          <div className="srv-ui-row">
            <span className="srv-ui-label">Auto-Triage</span>
            <span className="srv-ui-pill srv-ui-pill--ok">24/7 Live</span>
          </div>
        </div>
      );
    case "analytics-bi":
      return (
        <div className="srv-mini-ui" aria-hidden="true">
          <div className="srv-ui-row">
            <span className="srv-ui-label">Conversion KPI</span>
            <span className="srv-ui-pill srv-ui-pill--accent">Live</span>
          </div>
          <div className="srv-ui-bars">
            <span style={{ height: "38%" }} />
            <span style={{ height: "54%" }} />
            <span style={{ height: "46%" }} />
            <span style={{ height: "72%" }} />
            <span style={{ height: "64%" }} />
            <span style={{ height: "94%" }} className="is-accent" />
          </div>
        </div>
      );
    default:
      return (
        <div className="srv-mini-ui" aria-hidden="true">
          <div className="srv-ui-row">
            <span className="srv-ui-label">Core Web Vitals</span>
            <span className="srv-ui-pill srv-ui-pill--ok">Fast</span>
          </div>
          <div className="srv-ui-progress">
            <span style={{ width: "92%" }} />
          </div>
        </div>
      );
  }
}

export default function Services({ sectionNum = "01" }) {
  return (
    <section id="services" className="section">
      <div className="container">
        <div className="section-header section-header--split">
          <div>
            <span className="eyebrow">{sectionNum} / Studio Capabilities</span>
            <h2 className="section-title">
              Everything your business needs to look{" "}
              <span className="serif-italic">premium online.</span>
            </h2>
          </div>
          <p className="section-subtitle">
            We combine sharp design with real software engineering—so your website doesn’t just
            sit online, it actively books appointments and organizes your business.
          </p>
        </div>

        <div className="services-grid">
          {STUDIO_DATA.services.map((srv, idx) => (
            <Reveal key={srv.id} delay={idx * 0.05}>
              <TiltCard className="service-card">
                <div className="service-head">
                  <span className="service-num">{srv.number}</span>
                </div>
                <ServiceMiniUI id={srv.id} />
                <h3 className="service-title">{srv.title}</h3>
                <p className="service-desc">{srv.description}</p>
                <ul className="service-list">
                  {srv.deliverables.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="service-ideal">Ideal for: {srv.idealFor}</p>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
