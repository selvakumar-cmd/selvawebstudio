import { STUDIO_DATA } from "../data/studioData";
import { Reveal, TiltCard } from "./MotionPrimitives.jsx";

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
