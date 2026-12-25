import { ArrowUpRight, Check } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { STUDIO_DATA } from "../data/studioData";
import ReviewSpotlight from "./ReviewSpotlight";

function CaseStudyCard({ project, onSelectSimilar }) {
  const [activeTabId, setActiveTabId] = useState(project.tabs[0].id);
  const activeTab = project.tabs.find((t) => t.id === activeTabId) || project.tabs[0];
  const domainLabel = project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "");

  return (
    <article className="case-card">
      <div className="case-split">
        <div className="case-left">
          <div>
            <span className="case-badge">{project.badge}</span>
            <h3 className="case-title">{project.title}</h3>
            <p className="case-industry">{project.industry}</p>
          </div>

          <p className="case-summary">{project.summary}</p>

          <div className="case-story-box">
            <div className="case-tabs" role="tablist" aria-label={`${project.title} breakdown`}>
              {project.tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTabId === tab.id}
                  className={`case-tab ${activeTabId === tab.id ? "is-active" : ""}`}
                  onClick={() => setActiveTabId(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="case-tab-panel" role="tabpanel">
              <h4>{activeTab.heading}</h4>
              <p>{activeTab.body}</p>
            </div>
          </div>

          <div className="case-actions">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary btn--sm"
            >
              Visit Live Client Site <ArrowUpRight size={16} />
            </a>
            <button
              type="button"
              className="btn btn--secondary btn--sm"
              onClick={() => onSelectSimilar(project.title)}
            >
              Build Similar for My Business
            </button>
          </div>
        </div>

        <div className="case-right">
          {project.previewImage && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="case-preview-frame"
              aria-label={`Open live preview of ${project.title}`}
            >
              <div className="case-preview-bar">
                <span className="preview-dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="preview-url">{domainLabel}</span>
                <ArrowUpRight size={13} />
              </div>
              <img
                src={project.previewImage}
                alt={`${project.title} live website preview`}
                className="case-preview-img"
                loading="lazy"
                decoding="async"
              />
            </a>
          )}

          <div className="case-metrics-grid">
            {project.metrics.map((m) => (
              <div key={m.label} className="case-metric-box">
                <strong>{m.value}</strong>
                <span>{m.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="case-highlights case-highlights--footer">
        {project.highlights.map((tag) => (
          <span key={tag} className="chip">
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}

export default function ClientShowcase({
  onSelectSimilar,
  showNextBanner = true,
  sectionNum = "01"
}) {
  const waSimilarHref = `https://wa.me/${STUDIO_DATA.brand.phoneRaw}?text=${encodeURIComponent(
    "Hi Selvakumar, I saw your client launches on Harrington Studio and want to build a website for my business."
  )}`;

  return (
    <section id="work" className="section">
      <div className="container">
        <div className="section-header section-header--split">
          <div>
            <span className="eyebrow">{sectionNum} / Featured Launches &amp; Showcases</span>
            <h2 className="section-title">
              Real client work, built for{" "}
              <span className="serif-italic">real business growth.</span>
            </h2>
          </div>
          <p className="section-subtitle">
            Every engagement is custom-crafted around the client’s industry, customer journey, and
            day-to-day operations.
          </p>
        </div>

        <div className="case-stack">
          {STUDIO_DATA.clientProjects.map((project) => (
            <CaseStudyCard
              key={project.id}
              project={project}
              onSelectSimilar={onSelectSimilar}
            />
          ))}
        </div>

        <ReviewSpotlight />

        {showNextBanner && (
          <aside className="next-slot-banner">
            <div className="next-slot-copy">
              <div className="next-slot-head">
                <span className="eyebrow">Next Client Launch</span>
                <span className="slot-pill">Slot Open</span>
              </div>
              <h3>Your business could be our next flagship case study.</h3>
              <div className="next-slot-inline-list">
                <span><Check size={14} /> 48-hour first look</span>
                <span><Check size={14} /> WhatsApp booking flows</span>
                <span><Check size={14} /> Google Maps &amp; SEO</span>
                <span><Check size={14} /> Optional Admin CRM</span>
              </div>
            </div>

            <div className="next-slot-cta-row">
              <Link to="/contact" className="btn btn--primary">
                Reserve Your Build Slot
              </Link>
              <a
                href={waSimilarHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary"
              >
                Discuss on WhatsApp
              </a>
            </div>
          </aside>
        )}
      </div>
    </section>
  );
}
