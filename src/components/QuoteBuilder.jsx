import { ArrowUpRight, Copy, Mail, MessageCircle } from "lucide-react";
import { useState } from "react";
import { STUDIO_DATA } from "../data/studioData";

const PROJECT_TYPES = [
  "Business Website",
  "E-Commerce / Booking Site",
  "Website + Admin CRM",
  "AI Automation / Assistant",
  "Analytics Dashboard",
  "Website Redesign"
];

const PACKAGE_OPTIONS = [
  "Starter Brand Website",
  "Business Growth Suite",
  "Custom Web App & CRM"
];

const TIMELINES = ["Urgent (1–2 Weeks)", "Standard (2–4 Weeks)", "Flexible"];

export default function QuoteBuilder({
  scope,
  setScope,
  onNotify,
  sectionNum = "01",
  currency = "USD",
  onChangeCurrency
}) {
  const [form, setForm] = useState({
    clientName: "",
    businessName: "",
    clientPhone: "",
    clientCity: "",
    projectNotes: ""
  });

  const { brand, packages } = STUDIO_DATA;
  const selectedPkg = packages.find((p) => p.name === scope.packageName);
  const startingEstimate = selectedPkg
    ? currency === "INR"
      ? selectedPkg.priceINR
      : selectedPkg.priceUSD
    : "";

  const briefText = [
    "Hi Selvakumar (Selva Web Studio),",
    "I'd like to discuss a new project:",
    "",
    `• Client: ${form.clientName.trim() || "[Your Name]"}`,
    `• Business: ${form.businessName.trim() || "[Your Business]"}`,
    `• Location: ${form.clientCity.trim() || "Not specified"}`,
    `• Phone: ${form.clientPhone.trim() || "Not provided"}`,
    `• Need: ${scope.projectType}`,
    `• Package: ${scope.packageName}${startingEstimate ? ` (Starting at ${startingEstimate})` : ""}`,
    `• Timeline: ${scope.timeline}`,
    `• Notes: ${form.projectNotes.trim() || "Looking for a quote and timeline."}`
  ].join("\n");

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validateRequiredFields = () => {
    if (!form.clientName.trim() || !form.businessName.trim()) {
      onNotify("Please enter your name and business name first.");
      return false;
    }
    return true;
  };

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    if (!validateRequiredFields()) return;
    const url = `https://wa.me/${brand.phoneRaw}?text=${encodeURIComponent(briefText)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleEmailSend = () => {
    if (!validateRequiredFields()) return;
    const subject = `New Project Inquiry — ${scope.packageName} | Selva Web Studio`;
    window.location.href = `mailto:${brand.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(briefText)}`;
  };

  const handleCopy = async (value) => {
    try {
      await navigator.clipboard.writeText(value);
      onNotify(`Copied: ${value}`);
    } catch {
      onNotify(`Copy: ${value}`);
    }
  };

  return (
    <section id="quote" className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">{sectionNum} / Start Your Project</span>
          <h2 className="section-title">
            Tell us what you’re building—get a{" "}
            <span className="serif-italic">clear plan within 24 hours.</span>
          </h2>
          <p className="section-subtitle">
            Configure your scope below to generate an instant project brief and send it straight to{" "}
            {brand.founder} on WhatsApp or Email.
          </p>
        </div>

        <div className="quote-layout">
          <form className="quote-card" onSubmit={handleWhatsAppSubmit}>
            <div className="field">
              <label>1. What do you want to build?</label>
              <div className="pill-selector">
                {PROJECT_TYPES.map((type) => (
                  <button
                    key={type}
                    type="button"
                    className={`pill-option ${scope.projectType === type ? "is-selected" : ""}`}
                    onClick={() => setScope((prev) => ({ ...prev, projectType: type }))}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className="field">
              <div className="field-label-row">
                <label>2. Preferred Package</label>
                {onChangeCurrency && (
                  <div className="currency-switch currency-switch--sm" role="group" aria-label="Currency">
                    <button
                      type="button"
                      className={`currency-btn ${currency === "USD" ? "is-active" : ""}`}
                      onClick={() => onChangeCurrency("USD")}
                    >
                      USD
                    </button>
                    <button
                      type="button"
                      className={`currency-btn ${currency === "INR" ? "is-active" : ""}`}
                      onClick={() => onChangeCurrency("INR")}
                    >
                      INR
                    </button>
                  </div>
                )}
              </div>
              <div className="pill-selector">
                {PACKAGE_OPTIONS.map((pkg) => (
                  <button
                    key={pkg}
                    type="button"
                    className={`pill-option ${scope.packageName === pkg ? "is-selected" : ""}`}
                    onClick={() => setScope((prev) => ({ ...prev, packageName: pkg }))}
                  >
                    {pkg}
                  </button>
                ))}
              </div>
            </div>

            <div className="field">
              <label>3. Target Timeline</label>
              <div className="pill-selector">
                {TIMELINES.map((tl) => (
                  <button
                    key={tl}
                    type="button"
                    className={`pill-option ${scope.timeline === tl ? "is-selected" : ""}`}
                    onClick={() => setScope((prev) => ({ ...prev, timeline: tl }))}
                  >
                    {tl}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-grid">
              <div className="field">
                <label htmlFor="clientName">Your Name *</label>
                <input
                  id="clientName"
                  name="clientName"
                  type="text"
                  value={form.clientName}
                  onChange={handleFieldChange}
                  placeholder="e.g., Arjun Ramesh"
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="businessName">Business / Brand Name *</label>
                <input
                  id="businessName"
                  name="businessName"
                  type="text"
                  value={form.businessName}
                  onChange={handleFieldChange}
                  placeholder="e.g., Velan Silk House"
                  required
                />
              </div>
            </div>

            <div className="form-grid">
              <div className="field">
                <label htmlFor="clientPhone">Phone / WhatsApp Number</label>
                <input
                  id="clientPhone"
                  name="clientPhone"
                  type="tel"
                  value={form.clientPhone}
                  onChange={handleFieldChange}
                  placeholder="+91 98XXX XXXXX"
                />
              </div>
              <div className="field">
                <label htmlFor="clientCity">City / Country</label>
                <input
                  id="clientCity"
                  name="clientCity"
                  type="text"
                  value={form.clientCity}
                  onChange={handleFieldChange}
                  placeholder="e.g., Chennai, India"
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="projectNotes">Key Goals or Reference Links</label>
              <textarea
                id="projectNotes"
                name="projectNotes"
                rows={3}
                value={form.projectNotes}
                onChange={handleFieldChange}
                placeholder="Tell us about your services, number of pages, or any reference website you like..."
              />
            </div>

            <div className="brief-preview" aria-live="polite">
              <span className="brief-preview-label">Live Project Brief Preview</span>
              <pre>{briefText}</pre>
            </div>

            <div className="quote-submit-row">
              <button type="submit" className="btn btn--primary">
                <MessageCircle size={17} /> Send Brief on WhatsApp
              </button>
              <button type="button" className="btn btn--secondary" onClick={handleEmailSend}>
                <Mail size={17} /> Send via Email
              </button>
            </div>
          </form>

          <aside className="contact-card" aria-label="Direct Studio Contact">
            <div>
              <span className="eyebrow">Direct Founder Line</span>
              <h3 style={{ fontSize: "1.45rem", marginTop: "0.45rem" }}>
                Prefer a quick call or direct chat?
              </h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.93rem", marginTop: "0.45rem" }}>
                Reach out directly to {brand.founder}. Available for Chennai in-person meetings and
                remote clients worldwide.
              </p>
            </div>

            <div className="contact-item">
              <div>
                <span className="contact-item-label">WhatsApp &amp; Phone</span>
                <a href={`tel:+${brand.phoneRaw}`} className="contact-item-val">
                  {brand.phoneDisplay}
                </a>
              </div>
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={() => handleCopy(brand.phoneDisplay)}
              >
                <Copy size={14} /> Copy
              </button>
            </div>

            <div className="contact-item">
              <div>
                <span className="contact-item-label">Studio Email</span>
                <a href={`mailto:${brand.email}`} className="contact-item-val">
                  {brand.email}
                </a>
              </div>
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={() => handleCopy(brand.email)}
              >
                <Copy size={14} /> Copy
              </button>
            </div>

            <div className="contact-item">
              <div>
                <span className="contact-item-label">Studio Base &amp; Time Zones</span>
                <span className="contact-item-val">{brand.location}</span>
                <span className="contact-item-sub">{brand.timeZones}</span>
              </div>
            </div>

            <div className="contact-item">
              <div>
                <span className="contact-item-label">Global Payments Accepted</span>
                <span className="contact-item-sub">{brand.payments}</span>
              </div>
            </div>

            <div className="contact-item">
              <div>
                <span className="contact-item-label">Founder LinkedIn</span>
                <a
                  href={brand.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-item-val"
                >
                  linkedin.com/in/contact-selvakumar
                </a>
              </div>
              <a
                href={brand.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--ghost btn--sm"
              >
                Open <ArrowUpRight size={14} />
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
