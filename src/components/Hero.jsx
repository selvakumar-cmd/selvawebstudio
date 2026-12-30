import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { STUDIO_DATA } from "../data/studioData";

const SHORT_LABELS = {
  "new-look-designer-studio": "New Look",
  chikaratech: "ChikaraTech",
  "sol-and-root": "Sol & Root",
  "kestrel-architecture": "Kestrel"
};

function getDisplayHost(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export default function Hero() {
  const { brand, clientProjects } = STUDIO_DATA;
  const featured = clientProjects.slice(0, 4);
  const [activeIdx, setActiveIdx] = useState(0);
  const activeProject = featured[activeIdx] || featured[0];

  return (
    <section className="hero atelier-hero">
      <div className="container atelier-hero-inner">
        <div className="atelier-hero-top">
          <span className="atelier-availability">
            <span className="atelier-live-dot" aria-hidden="true" />
            Accepting New Client Projects · Chennai &amp; Remote Worldwide
          </span>
          <span className="atelier-meta">Est. Direct-Founder Studio</span>
        </div>

        <div className="atelier-hero-grid">
          <div className="atelier-hero-copy">
            <h1 className="hero-title atelier-title">
              Websites &amp; custom systems built to convert{" "}
              <span className="serif-italic">discerning clients.</span>
            </h1>

            <p className="hero-lead atelier-lead">
              Harrington Studio partners directly with founders across India and worldwide—pairing
              calm editorial craft, 48-hour first drafts, and production React &amp; CRM
              engineering with transparent, direct-founder pricing.
            </p>

            <div className="hero-ctas atelier-ctas">
              <Link to="/contact" className="btn btn--primary">
                Start a Project <ArrowUpRight size={15} />
              </Link>
              <Link to="/work" className="btn btn--secondary">
                Selected Work ({clientProjects.length})
              </Link>
            </div>

            <div className="atelier-trust-line">
              <span>Direct with {brand.founder}</span>
              <span className="atelier-sep" aria-hidden="true">·</span>
              <span>5.0 ★ Verified Review</span>
              <span className="atelier-sep" aria-hidden="true">·</span>
              <span>No agency handoffs</span>
            </div>
          </div>

          {activeProject && (
            <div className="atelier-showcase">
              <a
                href={activeProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="atelier-frame"
                aria-label={`Open live site: ${activeProject.title}`}
              >
                <div className="atelier-browser-bar" aria-hidden="true">
                  <div className="atelier-browser-dots">
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="atelier-browser-url">
                    {getDisplayHost(activeProject.liveUrl)}
                  </div>
                  <ArrowUpRight size={13} className="atelier-browser-ext" />
                </div>

                <div className="atelier-frame-media">
                  <img
                    src={activeProject.previewImage}
                    alt={`${activeProject.title} — ${activeProject.industry}`}
                    className="atelier-frame-img"
                  />
                </div>

                <div className="atelier-frame-bar">
                  <div>
                    <strong>{activeProject.title}</strong>
                    <span>
                      {activeProject.metrics[0]?.value} · {activeProject.metrics[1]?.value}
                    </span>
                  </div>
                  <span className="atelier-frame-link">
                    0{activeIdx + 1} / 0{featured.length} · Visit Live <ArrowUpRight size={13} />
                  </span>
                </div>
              </a>

              <div className="atelier-switcher" role="tablist" aria-label="Preview featured builds">
                {featured.map((proj, idx) => (
                  <button
                    key={proj.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIdx}
                    className={`atelier-switch-btn ${idx === activeIdx ? "is-active" : ""}`}
                    onClick={() => setActiveIdx(idx)}
                  >
                    <span className="atelier-switch-num">0{idx + 1}</span>
                    <span className="atelier-switch-name">
                      {SHORT_LABELS[proj.id] || proj.title}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
