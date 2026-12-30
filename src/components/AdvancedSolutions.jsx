import {
  FileSpreadsheet,
  MapPin,
  QrCode,
  SearchCheck,
  TerminalSquare
} from "lucide-react";
import { KineticText } from "./MotionPrimitives.jsx";

const ADVANCED_ITEMS = [
  {
    icon: SearchCheck,
    tag: "On-Demand",
    title: "Admin Panel with Built-In SEO Controls",
    desc: "Manage page titles, meta descriptions, OG preview images, URL slugs, and sitemap updates directly from /admin—no developer needed.",
    note: "Best paired with Multi-Page & CRM builds"
  },
  {
    icon: QrCode,
    tag: "Hospitality",
    title: "Restaurant QR Ordering & Review Setup",
    desc: "Table-wise QR scan menus, instant WhatsApp/kitchen order routing, and automated Google Review prompts right after billing.",
    note: "Zero app install · Fast mobile menu"
  },
  {
    icon: MapPin,
    tag: "Local Growth",
    title: "Embedded Google Maps Live Directions",
    desc: "Interactive branch locator with live route guidance embedded right inside your website so visitors navigate without bouncing away.",
    note: "Ideal for studios, clinics & showrooms"
  },
  {
    icon: FileSpreadsheet,
    tag: "Payments",
    title: "Digital Invoice, Auto Currency & QR Pay",
    desc: "GST-ready PDF invoices, automatic currency conversion (INR / USD / MYR / GBP / AED), and one-tap UPI or QR payment links.",
    note: "Built for local & international clients"
  },
  {
    icon: TerminalSquare,
    tag: "Phase 2",
    title: "Tally & Chrome Extension Tools",
    desc: "Custom Tally sync utilities and browser productivity extensions shipped privately via GitHub releases with serial-key licensing.",
    note: "Later-stage custom engineering"
  }
];

export default function AdvancedSolutions({ sectionNum = "04" }) {
  return (
    <section id="advanced-solutions" className="section">
      <div className="container">
        <div className="section-header section-header--split">
          <div>
            <span className="eyebrow">{sectionNum} / Advanced Solutions &amp; Add-Ons</span>
            <h2 className="section-title">
              <KineticText text="Pro modules available" />{" "}
              <span className="serif-italic">on demand.</span>
            </h2>
          </div>
          <p className="section-subtitle">
            Not forced on Day 1. Add these market-ready upgrades whenever your business is ready
            to scale operations or automation.
          </p>
        </div>

        <div className="adv-grid">
          {ADVANCED_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="adv-card">
                <div className="adv-card-top">
                  <span className="adv-icon" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <span className="adv-tag">{item.tag}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <span className="adv-card-note">{item.note}</span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
