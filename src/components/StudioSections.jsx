import { Check } from "lucide-react";
import { STUDIO_DATA } from "../data/studioData";
import { KineticText, Reveal, TiltCard } from "./MotionPrimitives.jsx";

export function Industries({ sectionNum = "02" }) {
  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">{sectionNum} / Who We Partner With</span>
          <h2 className="section-title">
            Tailored digital experiences for{" "}
            <span className="serif-italic">service &amp; brand leaders.</span>
          </h2>
        </div>

        <div className="industries-grid">
          {STUDIO_DATA.industries.map((ind) => (
            <div key={ind.title} className="industry-card">
              <h3>{ind.title}</h3>
              <p>{ind.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Process({ sectionNum = "03" }) {
  return (
    <section id="process" className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">{sectionNum} / How We Work</span>
          <h2 className="section-title">
            <KineticText text="From first call to" />{" "}
            <span className="serif-italic">live launch</span>{" "}
            <KineticText text="in four clear steps." />
          </h2>
        </div>

        <div className="process-grid">
          {STUDIO_DATA.process.map((item) => (
            <article key={item.step} className="process-card">
              <div className="process-meta">
                <span className="process-step">STEP {item.step}</span>
                <span className="process-duration">{item.duration}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Packages({ onSelectPackage, sectionNum = "04" }) {
  return (
    <section id="packages" className="section">
      <div className="container">
        <div className="section-header section-header--split">
          <div>
            <span className="eyebrow">{sectionNum} / Engagement Packages</span>
            <h2 className="section-title">
              <KineticText text="Clear scopes built around your" />{" "}
              <span className="serif-italic">growth stage.</span>
            </h2>
          </div>
          <p className="section-subtitle">
            Select a package below to pre-fill your scope brief and receive a tailored quote via
            WhatsApp or Email.
          </p>
        </div>

        <div className="packages-grid">
          {STUDIO_DATA.packages.map((pkg, idx) => (
            <Reveal key={pkg.id} delay={idx * 0.06}>
              <TiltCard
                className={`package-card ${pkg.featured ? "package-card--featured" : ""}`}
              >
                <div className="package-intro">
                  <div className="package-top">
                    <span className="package-badge">{pkg.badge}</span>
                    <span className="package-timeline">{pkg.timeline}</span>
                  </div>
                  <h3 className="package-name">{pkg.name}</h3>
                  <p className="package-ideal">Best for: {pkg.idealFor}</p>
                  <p className="package-summary">{pkg.summary}</p>
                </div>
                <ul className="package-features">
                  {pkg.features.map((feat) => (
                    <li key={feat}>
                      <Check size={15} className="pkg-check" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  className={`btn ${pkg.featured ? "btn--primary" : "btn--secondary"} btn--block`}
                  onClick={() => onSelectPackage(pkg)}
                >
                  {pkg.ctaText}
                </button>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
