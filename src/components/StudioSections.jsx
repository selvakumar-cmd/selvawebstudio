import { ArrowUpRight, Check } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { STUDIO_DATA } from "../data/studioData";
import { KineticText } from "./MotionPrimitives.jsx";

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

        <div className="pkg-calc-link-row">
          <Link to="/pricing" className="btn btn--secondary btn--sm">
            Open Interactive Pricing Calculator <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}

const STAGE_OUTPUTS = {
  "01": [
    "Goal & audience mapping",
    "Feature list & page architecture",
    "Written timeline & direct-founder quote"
  ],
  "02": [
    "Live interactive homepage draft",
    "Bespoke typography, palette & mobile flow",
    "Early direction check before full build"
  ],
  "03": [
    "Production React + backend/CRM code",
    "WhatsApp booking & SEO metadata wired in",
    "Prompt revisions until every detail feels right"
  ],
  "04": [
    "Fast Vercel cloud deployment + SSL",
    "Domain connection & device QA",
    "Handover walkthrough & ongoing care"
  ]
};

export function Process({ sectionNum = "02" }) {
  const [activeStep, setActiveStep] = useState(STUDIO_DATA.process[0].step);
  const current =
    STUDIO_DATA.process.find((item) => item.step === activeStep) || STUDIO_DATA.process[0];
  const outputs = STAGE_OUTPUTS[current.step] || [];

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

        <div className="process-interactive">
          <div className="process-tabs" role="tablist" aria-label="Studio process stages">
            {STUDIO_DATA.process.map((item) => (
              <button
                key={item.step}
                type="button"
                role="tab"
                aria-selected={activeStep === item.step}
                className={`process-tab-btn ${activeStep === item.step ? "is-active" : ""}`}
                onClick={() => setActiveStep(item.step)}
              >
                <div className="process-meta">
                  <span className="process-step">{item.step}</span>
                  <span className="process-duration">{item.duration}</span>
                </div>
                <strong>{item.title}</strong>
              </button>
            ))}
          </div>

          <div className="process-detail-panel" role="tabpanel">
            <div className="process-detail-top">
              <span className="eyebrow">
                Phase {current.step} · {current.duration}
              </span>
              <span className="hsp-live-pill">Direct Founder</span>
            </div>
            <h3>{current.title}</h3>
            <p>{current.description}</p>
            <ul className="process-outputs">
              {outputs.map((line) => (
                <li key={line}>
                  <Check size={15} />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Packages({ onSelectPackage, sectionNum = "03" }) {
  return (
    <section id="packages" className="section">
      <div className="container">
        <div className="section-header section-header--split">
          <div>
            <span className="eyebrow">{sectionNum} / Engagement Scopes</span>
            <h2 className="section-title">
              <KineticText text="Clear scopes built around your" />{" "}
              <span className="serif-italic">growth stage.</span>
            </h2>
          </div>
          <p className="section-subtitle">
            Select a scope below to pre-fill your project brief and receive a tailored written
            quote directly from Selvakumar S.
          </p>
        </div>

        <div className="packages-grid">
          {STUDIO_DATA.packages.map((pkg) => (
            <article
              key={pkg.id}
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
                className={`btn ${pkg.featured ? "btn--featured-invert" : "btn--secondary"} btn--block`}
                onClick={() => onSelectPackage(pkg)}
              >
                {pkg.ctaText}
              </button>
            </article>
          ))}
        </div>

        <div className="pkg-calc-link-row">
          <Link to="/pricing" className="btn btn--secondary btn--sm">
            Open Interactive Pricing Calculator <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
