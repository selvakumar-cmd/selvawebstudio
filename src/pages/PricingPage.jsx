import { ArrowUpRight, Check, MessageCircle } from "lucide-react";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import AdvancedSolutions from "../components/AdvancedSolutions.jsx";
import CtaBanner from "../components/CtaBanner.jsx";
import { STUDIO_DATA } from "../data/studioData";
import { usePageSeo } from "../hooks/usePageSeo";

const BASE_TIERS = [
  {
    id: "single",
    name: "Single-Page Launch",
    price: 10000,
    timeline: "Fast Launch",
    projectType: "Business Website",
    packageName: "Starter Brand Website",
    desc: "Clean high-converting landing page with WhatsApp CTA & mobile speed."
  },
  {
    id: "five",
    name: "5-Page Business Site",
    price: 25000,
    timeline: "1–2 Weeks",
    projectType: "Business Website",
    packageName: "Business Growth Suite",
    desc: "Home, About, Services, Work & Contact tailored for trust & leads."
  },
  {
    id: "multi",
    name: "Multi-Page Flagship",
    price: 45000,
    timeline: "2–3 Weeks",
    projectType: "E-Commerce / Booking Site",
    packageName: "Business Growth Suite",
    desc: "7+ bespoke pages, galleries/catalogs & structured booking flows."
  }
];

const ADDONS = [
  {
    id: "seo",
    name: "SEO (Search Console + Local / GEO)",
    price: 10000,
    desc: "Google Search Console, structured schema, sitemap & city/regional indexing."
  },
  {
    id: "chatbot",
    name: "Lead & FAQ Chatbot Setup",
    price: 8000,
    desc: "Guided quick-reply assistant to qualify enquiries & route straight to WhatsApp."
  },
  {
    id: "admin",
    name: "Admin Panel (Orders, Content & SEO)",
    price: 20000,
    desc: "Protected /admin dashboard synced to a live cloud database without coding."
  },
  {
    id: "marketing",
    name: "Digital Marketing Starter Add-On",
    price: 10000,
    desc: "Launch creatives, tracking setup & conversion campaign kickoff pack."
  },
  {
    id: "maps_qr",
    name: "Live Maps & QR Payment / Ordering",
    price: 7000,
    desc: "Embedded Google Maps directions + UPI/QR pay or table-scan menu flow."
  }
];

const PRESETS = [
  {
    id: "starter",
    label: "Starter · ₹10k–₹15k",
    baseId: "single",
    addons: [],
    sliderValue: 15000
  },
  {
    id: "recommended",
    label: "Recommended · ₹55k",
    baseId: "multi",
    addons: ["seo"],
    sliderValue: 55000
  },
  {
    id: "recommended_mkt",
    label: "Mid-Tier + Marketing · ₹65k",
    baseId: "multi",
    addons: ["seo", "marketing"],
    sliderValue: 65000
  },
  {
    id: "fullstack",
    label: "Full-Stack CRM · ₹85k",
    baseId: "multi",
    addons: ["seo", "admin", "marketing"],
    sliderValue: 85000
  }
];

function formatINR(amount) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function getBudgetUnlockConfig(budget) {
  if (budget <= 15000) {
    return {
      baseId: "single",
      addons: [],
      note: "Starter range (₹10k–₹15k): Single-page conversion site, responsive mobile polish, WhatsApp lead CTA & clean basic metadata."
    };
  }
  if (budget <= 30000) {
    return {
      baseId: "five",
      addons: [],
      note: "Growth entry (₹20k–₹30k): 5-page business site built to showcase credibility, services & direct inquiries."
    };
  }
  if (budget <= 40000) {
    return {
      baseId: "five",
      addons: ["seo"],
      note: "Local visibility tier (₹35k–₹40k): 5-page site + Google Search Console / GEO SEO setup."
    };
  }
  if (budget <= 55000) {
    return {
      baseId: "multi",
      addons: ["seo"],
      note: "Recommended benchmark (₹55k): Multi-page flagship (7+ pages) + Search Console / Local SEO included."
    };
  }
  if (budget <= 70000) {
    return {
      baseId: "multi",
      addons: ["seo", "marketing"],
      note: "Flagship + Marketing (₹65k–₹70k): Multi-page website, SEO & ₹10k Digital Marketing kickoff add-on."
    };
  }
  if (budget <= 90000) {
    return {
      baseId: "multi",
      addons: ["seo", "admin", "marketing"],
      note: "Full-Stack Suite (₹75k–₹90k): Multi-page flagship + SEO + Admin Panel + Digital Marketing add-on."
    };
  }
  return {
    baseId: "multi",
    addons: ["seo", "chatbot", "admin", "marketing", "maps_qr"],
    note: "Complete Studio System (₹95k+): Every core module unlocked — Multi-page flagship, SEO, Chatbot, Admin Panel, Marketing & QR/Maps."
  };
}

export default function PricingPage({ onApplyEstimate }) {
  const { brand } = STUDIO_DATA;
  const navigate = useNavigate();

  const [baseId, setBaseId] = useState("multi");
  const [selectedAddons, setSelectedAddons] = useState(["seo"]);
  const [sliderBudget, setSliderBudget] = useState(55000);
  const [activePreset, setActivePreset] = useState("recommended");

  usePageSeo({
    title: "Pricing Calculator | Harrington Studio — Transparent Website Estimates",
    description:
      "Build your own website estimate with our interactive menu-card pricing calculator. Starter ₹10k–₹15k, Recommended ₹55k, Digital Marketing add-on ₹10k, and custom Admin CRMs.",
    path: "/pricing"
  });

  const baseTier = useMemo(
    () => BASE_TIERS.find((t) => t.id === baseId) || BASE_TIERS[0],
    [baseId]
  );

  const chosenAddons = useMemo(
    () => ADDONS.filter((a) => selectedAddons.includes(a.id)),
    [selectedAddons]
  );

  const total = useMemo(
    () => baseTier.price + chosenAddons.reduce((sum, a) => sum + a.price, 0),
    [baseTier, chosenAddons]
  );

  const advance = Math.round(total * 0.5);
  const unlockInfo = useMemo(() => getBudgetUnlockConfig(sliderBudget), [sliderBudget]);

  const tierLabel = useMemo(() => {
    if (total <= 18000) return "Starter Scope";
    if (total <= 40000) return "Business Scope";
    if (total <= 65000) return "Recommended Flagship";
    return "Full-Stack Studio System";
  }, [total]);

  const estTimeline = useMemo(() => {
    if (selectedAddons.includes("admin")) return "3–4 Weeks";
    if (baseId === "multi" || selectedAddons.length >= 2) return "2–3 Weeks";
    if (baseId === "five") return "1–2 Weeks";
    return "Fast Turnaround";
  }, [baseId, selectedAddons]);

  const sliderPct = Math.round(((sliderBudget - 10000) / (120000 - 10000)) * 100);

  const handleSliderChange = (e) => {
    const val = Number(e.target.value);
    setSliderBudget(val);
    setActivePreset("");
    const cfg = getBudgetUnlockConfig(val);
    setBaseId(cfg.baseId);
    setSelectedAddons(cfg.addons);
  };

  const applyPreset = (preset) => {
    setActivePreset(preset.id);
    setBaseId(preset.baseId);
    setSelectedAddons(preset.addons);
    setSliderBudget(preset.sliderValue);
  };

  const handleSelectBase = (tier) => {
    setActivePreset("");
    setBaseId(tier.id);
    const nextTotal =
      tier.price +
      ADDONS.filter((a) => selectedAddons.includes(a.id)).reduce((s, a) => s + a.price, 0);
    setSliderBudget(Math.min(120000, Math.max(10000, nextTotal)));
  };

  const toggleAddon = (addonId) => {
    setActivePreset("");
    const next = selectedAddons.includes(addonId)
      ? selectedAddons.filter((id) => id !== addonId)
      : [...selectedAddons, addonId];
    setSelectedAddons(next);
    const nextTotal =
      baseTier.price + ADDONS.filter((a) => next.includes(a.id)).reduce((s, a) => s + a.price, 0);
    setSliderBudget(Math.min(120000, Math.max(10000, nextTotal)));
  };

  const handleWhatsAppEstimate = () => {
    const lines = [
      `Hi ${brand.founder} (Harrington Studio),`,
      "I built my project estimate on your Pricing Calculator:",
      "",
      `• Base: ${baseTier.name} (${formatINR(baseTier.price)})`,
      chosenAddons.length
        ? `• Add-ons: ${chosenAddons.map((a) => `${a.name} (${formatINR(a.price)})`).join(", ")}`
        : "• Add-ons: None selected yet",
      `• Estimated Total: ${formatINR(total)} (${tierLabel})`,
      `• Target Timeline: ${estTimeline}`,
      "",
      "Please share the exact scope & 48-hour draft plan."
    ];
    window.open(
      `https://wa.me/${brand.phoneRaw}?text=${encodeURIComponent(lines.join("\n"))}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleContinueToBrief = () => {
    if (onApplyEstimate) {
      onApplyEstimate({
        projectType: selectedAddons.includes("admin") ? "Website + Admin CRM" : baseTier.projectType,
        packageName: `${baseTier.packageName} (~${formatINR(total)})`
      });
    } else {
      navigate("/contact");
    }
  };

  return (
    <>
      <section className="pricing-hero">
        <div className="container">
          <span className="eyebrow">Transparent Pricing Builder</span>
          <h1 className="atelier-title" style={{ marginTop: "0.6rem" }}>
            Build your project estimate{" "}
            <span className="serif-italic">in 30 seconds.</span>
          </h1>
          <p className="pricing-hero-lead">
            Drag the budget slider to see what fits inside your range—or pick exact pages and
            modules like a menu card. Zero surprise quotes; work directly with {brand.founder}.
          </p>

          <div className="pricing-presets" role="group" aria-label="Quick budget presets">
            {PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                className={`preset-pill ${activePreset === preset.id ? "is-active" : ""}`}
                onClick={() => applyPreset(preset)}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--bg-alt)" }}>
        <div className="container">
          <div className="calc-layout">
            <div className="calc-main">
              {/* Step 1: Budget Drag Slider */}
              <div className="calc-glass-panel">
                <div className="calc-panel-head">
                  <div>
                    <span className="eyebrow">01 / Drag Your Target Budget</span>
                    <h2>What unlocks at your budget?</h2>
                  </div>
                  <div className="calc-budget-readout">{formatINR(sliderBudget)}</div>
                </div>

                <input
                  type="range"
                  min={10000}
                  max={120000}
                  step={5000}
                  value={sliderBudget}
                  onChange={handleSliderChange}
                  className="budget-slider"
                  style={{ "--slider-pct": `${sliderPct}%` }}
                  aria-label="Target project budget in INR"
                />

                <div className="budget-ticks">
                  <span>₹10k</span>
                  <span>₹30k</span>
                  <span>₹55k (Recommended)</span>
                  <span>₹85k</span>
                  <span>₹1.2L</span>
                </div>

                <div className="budget-unlock-note">
                  <strong>Auto-matched:</strong> {unlockInfo.note}
                </div>
              </div>

              {/* Step 2: Menu-Card Base Selection */}
              <div className="calc-glass-panel">
                <div className="calc-panel-head">
                  <div>
                    <span className="eyebrow">02 / Select Website Scope</span>
                    <h2>Choose your foundation</h2>
                  </div>
                </div>

                <div className="calc-options-grid" role="radiogroup" aria-label="Base website scope">
                  {BASE_TIERS.map((tier) => {
                    const selected = tier.id === baseId;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        className={`calc-option-card ${selected ? "is-selected" : ""}`}
                        onClick={() => handleSelectBase(tier)}
                      >
                        <span className="calc-opt-price">{formatINR(tier.price)}</span>
                        <strong>{tier.name}</strong>
                        <small>{tier.desc}</small>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Add-Ons Menu */}
              <div className="calc-glass-panel">
                <div className="calc-panel-head">
                  <div>
                    <span className="eyebrow">03 / Add-On Modules</span>
                    <h2>Customize your build</h2>
                  </div>
                </div>

                <div className="calc-addon-list">
                  {ADDONS.map((addon) => {
                    const checked = selectedAddons.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        aria-pressed={checked}
                        className={`calc-addon-row ${checked ? "is-selected" : ""}`}
                        onClick={() => toggleAddon(addon.id)}
                      >
                        <div className="calc-addon-left">
                          <span className="calc-check-box" aria-hidden="true">
                            {checked && <Check size={13} strokeWidth={3} />}
                          </span>
                          <div>
                            <strong>{addon.name}</strong>
                            <span>{addon.desc}</span>
                          </div>
                        </div>
                        <span className="calc-addon-price">+{formatINR(addon.price)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Sticky Obsidian Glass Estimate Summary */}
            <aside className="calc-summary-card" aria-label="Live project estimate summary">
              <span className="calc-summary-tier">{tierLabel}</span>

              <div className="calc-total-box">
                <span className="calc-total-label">Estimated Investment</span>
                <strong className="calc-total-value">{formatINR(total)}</strong>
                <div className="calc-total-meta">
                  Est. timeline: {estTimeline} · 50% kickoff: {formatINR(advance)}
                </div>
              </div>

              <ul className="calc-breakdown">
                <li>
                  <span>{baseTier.name}</span>
                  <span>{formatINR(baseTier.price)}</span>
                </li>
                {chosenAddons.map((addon) => (
                  <li key={addon.id}>
                    <span>{addon.name}</span>
                    <span>+{formatINR(addon.price)}</span>
                  </li>
                ))}
              </ul>

              <div className="calc-summary-actions">
                <button
                  type="button"
                  className="btn btn--featured-invert btn--block"
                  onClick={handleWhatsAppEstimate}
                >
                  <MessageCircle size={17} />
                  <span>Send Estimate on WhatsApp</span>
                </button>
                <button
                  type="button"
                  className="btn calc-summary-outline btn--block"
                  onClick={handleContinueToBrief}
                >
                  <span>Continue to Scope Brief</span>
                  <ArrowUpRight size={15} />
                </button>
              </div>

              <p className="calc-summary-foot">
                Indicative estimate only. Final written scope is confirmed after a quick call.
                48-hour first interactive draft included after kickoff.
              </p>
            </aside>
          </div>
        </div>
      </section>

      <AdvancedSolutions sectionNum="04" />
      <CtaBanner />
    </>
  );
}
