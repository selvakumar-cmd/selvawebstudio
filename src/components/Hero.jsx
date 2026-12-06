import { Link } from "react-router-dom";
import { STUDIO_DATA } from "../data/studioData";

const TICKER_ITEMS = [
  "Business & Brand Websites",
  "E-Commerce & Booking Sites",
  "Live Admin CRM & Order Trackers",
  "AI Assistants & Automations",
  "KPI & Analytics Dashboards",
  "48-Hour First Visual Draft"
];

export default function Hero() {
  const { brand, heroMetrics } = STUDIO_DATA;
  const waHref = `https://wa.me/${brand.phoneRaw}?text=${encodeURIComponent(
    "Hi Selvakumar, I visited Selva Web Studio and would like to discuss a website for my business."
  )}`;

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <div className="status-pill">
              <span className="status-dot" aria-hidden="true" />
              <span>Accepting New Client Projects · Chennai &amp; Remote Worldwide</span>
            </div>

            <h1 className="hero-title">
              Websites &amp; custom systems that turn visitors into{" "}
              <span className="serif-italic">paying clients.</span>
            </h1>

            <p className="hero-lead">
              Selva Web Studio is an independent, budget-friendly web design studio in Chennai led
              by Selvakumar S. Working lean from home with zero agency overhead, we launch luxury
              business websites, WhatsApp booking flows, and custom Admin CRMs in days—not months.
            </p>

            <div className="hero-ctas">
              <Link to="/contact" className="btn btn--primary">
                Get a Free Project Quote
              </Link>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary"
              >
                Chat on WhatsApp
              </a>
              <Link to="/work" className="btn btn--ghost">
                See Client Launch &amp; Review
              </Link>
            </div>

            <div className="hero-metrics">
              {heroMetrics.map((metric) => (
                <div key={metric.label}>
                  <span className="hero-metric-val">{metric.value}</span>
                  <span className="hero-metric-label">{metric.label}</span>
                </div>
              ))}
            </div>
          </div>

          <aside className="hero-panel" aria-label="Studio Overview">
            <div className="hero-panel-top">
              <span>STUDIO BRIEFING</span>
              <span>CHENNAI · INDIA</span>
            </div>

            <div className="hero-founder-card">
              <div className="founder-logo-badge">
                <img src="/logo.png" alt="Selva Web Studio Emblem" className="founder-logo-img" />
              </div>
              <div>
                <strong>{brand.founder}</strong>
                <p className="case-industry">{brand.founderRole}</p>
              </div>
            </div>

            <div className="hero-panel-list">
              <div className="hero-panel-item">
                <div>
                  <strong>First Look in 48 Hours</strong>
                  <span>
                    Review an interactive draft within two days—proven with 5/5 client
                    satisfaction.
                  </span>
                </div>
              </div>
              <div className="hero-panel-item">
                <div>
                  <strong>Beyond Static Brochure Sites</strong>
                  <span>
                    Need an Admin CRM, order tracker, lookbook gallery, or AI workflow? We build
                    it in.
                  </span>
                </div>
              </div>
              <div className="hero-panel-item">
                <div>
                  <strong>Direct Founder Execution</strong>
                  <span>
                    Fast revisions, transparent scope, cloud launch, and ongoing support.
                  </span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <div className="studio-ticker" aria-hidden="true">
        <div className="ticker-track">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, index) => (
            <span key={index} className="ticker-item">
              <span className="ticker-star">✦</span> {item}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
