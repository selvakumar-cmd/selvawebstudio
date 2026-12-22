import gsap from "gsap";
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { STUDIO_DATA } from "../data/studioData";
import {
  CountUpMetric,
  Emblem3DCard,
  Hero3DGridFloor,
  Hero3DWireframeCanvas,
  HeroAuroraCanvas,
  MagneticButton
} from "./MotionPrimitives.jsx";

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
  const heroRef = useRef(null);
  const waHref = `https://wa.me/${brand.phoneRaw}?text=${encodeURIComponent(
    "Hi Selvakumar, I visited Harrington Studio and would like to discuss a website for my business."
  )}`;

  useEffect(() => {
    if (!heroRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        opacity: 0,
        y: 18,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform"
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <section ref={heroRef} className="hero">
        <HeroAuroraCanvas />
        <Hero3DGridFloor />
        <Hero3DWireframeCanvas />
        <div className="container hero-grid">
          <div>
            <div className="status-pill hero-stagger">
              <span className="status-dot" aria-hidden="true" />
              <span>Accepting New Client Projects · Chennai &amp; Remote Worldwide</span>
            </div>

            <h1 className="hero-title">
              Websites &amp; custom systems that turn visitors into{" "}
              <span className="serif-italic">paying clients.</span>
            </h1>

            <p className="hero-lead">
              Harrington Studio builds high-converting web &amp; CRM systems for founders and
              growing brands worldwide. Led directly by Selvakumar S in Chennai, we combine luxury
              craft, 48-hour first drafts, and transparent, direct-founder pricing.
            </p>

            <div className="hero-ctas hero-stagger">
              <MagneticButton>
                <Link to="/contact" className="btn btn--primary">
                  Get a Free Project Quote
                </Link>
              </MagneticButton>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary"
              >
                Chat on WhatsApp
              </a>
              <Link to="/work" className="btn btn--ghost">
                See Client Launches &amp; Review
              </Link>
            </div>

            <div className="hero-metrics">
              {heroMetrics.map((metric) => (
                <div key={metric.label}>
                  <CountUpMetric value={metric.value} className="hero-metric-val" />
                  <span className="hero-metric-label">{metric.label}</span>
                </div>
              ))}
            </div>
          </div>

          <Emblem3DCard className="hero-panel-3d-wrap">
            <aside className="hero-panel" aria-label="Studio Overview">
            <div className="hero-panel-top">
              <span>STUDIO BRIEFING</span>
              <span>CHENNAI · INDIA</span>
            </div>

            <div className="hero-founder-card">
              <div className="founder-logo-badge">
                <img src="/logo.png" alt="Harrington Studio Emblem" className="founder-logo-img" />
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
          </Emblem3DCard>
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
