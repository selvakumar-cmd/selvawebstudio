import { useEffect, useState } from "react";
import { STUDIO_DATA } from "../data/studioData";

const TABS = [
  { id: "site", label: "Brand Site", url: "harrington.studio/brand" },
  { id: "crm", label: "Admin CRM", url: "app.studio/admin/orders" },
  { id: "booking", label: "Booking", url: "studio.app/book" },
  { id: "ai", label: "AI Flow", url: "studio.app/automations" }
];

export default function HeroSystemPreview() {
  const { brand } = STUDIO_DATA;
  const [active, setActive] = useState("site");
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const id = window.setInterval(() => {
      setActive((prev) => {
        const idx = TABS.findIndex((t) => t.id === prev);
        return TABS[(idx + 1) % TABS.length].id;
      });
    }, 4500);
    return () => window.clearInterval(id);
  }, [paused]);

  const currentTab = TABS.find((t) => t.id === active) || TABS[0];

  return (
    <aside
      className="hero-panel hero-preview-panel"
      aria-label="Interactive System Preview"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="hsp-chrome">
        <div className="hsp-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="hsp-url">{currentTab.url}</span>
        <span className="hsp-speed">0.6s · 98/100</span>
      </div>

      <div className="hsp-tabs" role="tablist" aria-label="Live deliverable previews">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active === tab.id}
            className={`hsp-tab ${active === tab.id ? "is-active" : ""}`}
            onClick={() => {
              setPaused(true);
              setActive(tab.id);
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="hsp-stage" role="tabpanel">
        {active === "site" && (
          <div className="hsp-pane">
            <div className="hsp-mini-hero">
              <div className="hsp-mini-badge">
                <img src="/logo.png" alt="" className="founder-logo-img" />
              </div>
              <div className="hsp-mini-copy">
                <span className="hsp-mini-eyebrow">LIVE FLAGSHIP BUILD</span>
                <strong>Luxury Brand Website</strong>
                <span className="hsp-mini-sub">Mobile-first React · SEO · WhatsApp CTA</span>
              </div>
            </div>
            <div className="hsp-stat-row">
              <div className="hsp-stat">
                <strong>98</strong>
                <span>Lighthouse</span>
              </div>
              <div className="hsp-stat">
                <strong>48h</strong>
                <span>First Draft</span>
              </div>
              <div className="hsp-stat">
                <strong>7d</strong>
                <span>Launch</span>
              </div>
            </div>
            <div className="hsp-wire-bars" aria-hidden="true">
              <span className="hsp-bar hsp-bar--lg" />
              <span className="hsp-bar hsp-bar--md" />
              <span className="hsp-bar hsp-bar--accent" />
            </div>
          </div>
        )}

        {active === "crm" && (
          <div className="hsp-pane">
            <div className="hsp-crm-head">
              <strong>Live Admin CRM · Orders</strong>
              <span className="hsp-live-pill">Synced</span>
            </div>
            <div className="hsp-crm-list">
              <div className="hsp-crm-row">
                <div>
                  <strong>New Look Couture</strong>
                  <span>Custom Bridal Order #1042</span>
                </div>
                <span className="hsp-tag hsp-tag--ok">Launched</span>
              </div>
              <div className="hsp-crm-row">
                <div>
                  <strong>ChikaraTech EdTech</strong>
                  <span>Dual-Desk IST / MYT Intake</span>
                </div>
                <span className="hsp-tag hsp-tag--accent">Active</span>
              </div>
              <div className="hsp-crm-row">
                <div>
                  <strong>Studio Inquiry Lead</strong>
                  <span>WhatsApp Quote Brief · New</span>
                </div>
                <span className="hsp-tag">Review</span>
              </div>
            </div>
          </div>
        )}

        {active === "booking" && (
          <div className="hsp-pane">
            <div className="hsp-crm-head">
              <strong>Direct Booking &amp; Catalog</strong>
              <span className="hsp-live-pill">WhatsApp</span>
            </div>
            <div className="hsp-book-card">
              <span className="hsp-mini-eyebrow">NEW SLOT RESERVED</span>
              <strong>Brand Discovery Call</strong>
              <span className="hsp-mini-sub">Friday · 4:30 PM IST · 20 min</span>
              <div className="hsp-chip-row">
                <span className="hsp-chip is-on">Website</span>
                <span className="hsp-chip is-on">Admin CRM</span>
                <span className="hsp-chip">48h Draft</span>
              </div>
            </div>
            <div className="hsp-book-foot">
              <span>Auto-routed to founder WhatsApp</span>
              <strong>Confirmed ✓</strong>
            </div>
          </div>
        )}

        {active === "ai" && (
          <div className="hsp-pane">
            <div className="hsp-crm-head">
              <strong>AI Lead Automation Flow</strong>
              <span className="hsp-live-pill">24/7 Live</span>
            </div>
            <div className="hsp-flow">
              <div className="hsp-flow-node">
                <strong>01 · Visitor</strong>
                <span>WhatsApp / Web Form</span>
              </div>
              <span className="hsp-flow-arrow" aria-hidden="true">↓</span>
              <div className="hsp-flow-node is-accent">
                <strong>02 · AI Triage</strong>
                <span>Qualifies scope &amp; timeline</span>
              </div>
              <span className="hsp-flow-arrow" aria-hidden="true">↓</span>
              <div className="hsp-flow-node">
                <strong>03 · CRM Sync</strong>
                <span>Logs lead + instant founder alert</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="hsp-footer">
        <div className="hsp-founder-inline">
          <div className="founder-logo-badge hsp-founder-mini">
            <img src="/logo.png" alt="Harrington Studio Emblem" className="founder-logo-img" />
          </div>
          <div>
            <strong>{brand.founder}</strong>
            <span>{brand.location} · Direct Execution</span>
          </div>
        </div>
        <span className="hsp-rating">5.0 ★</span>
      </div>
    </aside>
  );
}
