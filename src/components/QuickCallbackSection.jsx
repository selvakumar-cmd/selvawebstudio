import { ArrowUpRight, Mail, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { STUDIO_DATA } from "../data/studioData";
import { KineticText } from "./MotionPrimitives.jsx";

export default function QuickCallbackSection({ sectionNum = "04" }) {
  const { brand } = STUDIO_DATA;
  const [form, setForm] = useState({
    name: "",
    phone: "",
    requirement: ""
  });
  const [sent, setSent] = useState(false);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;

    const text = [
      `Hi ${brand.founder} (Harrington Studio),`,
      "Please call me back / share a quote:",
      "",
      `• Name: ${form.name.trim()}`,
      `• Phone/WhatsApp: ${form.phone.trim() || "Not provided"}`,
      `• Requirement: ${form.requirement.trim() || "New website / CRM project"}`
    ].join("\n");

    setSent(true);
    window.open(
      `https://wa.me/${brand.phoneRaw}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section id="callback" className="section callback-section">
      <div className="container">
        <div className="callback-split">
          <div className="callback-aside">
            <div>
              <span className="eyebrow eyebrow--light">{sectionNum} / Request a Call Back</span>
              <h2 className="section-title callback-aside-title">
                <KineticText text="Direct line to the founder building your site." />
              </h2>
              <p className="callback-aside-lead">
                Share your business type and goal in 15 seconds. You receive a clear written scope,
                timeline, and 48-hour first-draft plan directly from {brand.founder}.
              </p>
            </div>

            <div className="callback-direct-list">
              <a href={`tel:+${brand.phoneRaw}`} className="callback-direct-item">
                <Phone size={15} />
                <span>{brand.phoneDisplay}</span>
              </a>
              <a href={`mailto:${brand.email}`} className="callback-direct-item">
                <Mail size={15} />
                <span>{brand.email}</span>
              </a>
              <div className="callback-trust-note">
                <ShieldCheck size={15} />
                <span>Mon–Sat · 9:30 AM – 8:30 PM IST · Zero spam</span>
              </div>
            </div>
          </div>

          <form className="callback-form-panel" onSubmit={handleSubmit}>
            <div className="callback-row">
              <div className="field">
                <label htmlFor="cb-name">Your Name *</label>
                <input
                  id="cb-name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={onChange}
                  placeholder="e.g., Arjun Kumar"
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="cb-phone">Phone / WhatsApp</label>
                <input
                  id="cb-phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={onChange}
                  placeholder="+91 98765 43210"
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="cb-req">What do you want to build?</label>
              <textarea
                id="cb-req"
                name="requirement"
                rows={4}
                value={form.requirement}
                onChange={onChange}
                placeholder="Business type, pages or Admin CRM needs, target launch week..."
              />
            </div>

            <button type="submit" className="btn btn--primary callback-submit">
              <MessageCircle size={17} />
              <span>{sent ? "Opened in WhatsApp — Send Again" : "Request a Call Back"}</span>
              <ArrowUpRight size={16} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
