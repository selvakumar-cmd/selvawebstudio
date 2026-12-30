import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { STUDIO_DATA } from "../data/studioData";

export function Faq({ sectionNum = "02" }) {
  const [openIndex, setOpenIndex] = useState(-1);

  return (
    <section id="faq" className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">{sectionNum} / Common Questions</span>
          <h2 className="section-title">
            Answers before we <span className="serif-italic">kick off.</span>
          </h2>
        </div>

        <div className="faq-list">
          {STUDIO_DATA.faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q} className={`faq-item ${isOpen ? "is-open" : ""}`}>
                <button
                  type="button"
                  className="faq-question"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                >
                  <span>{item.q}</span>
                  <span className="faq-icon" aria-hidden="true">
                    +
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="faq-answer"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      style={{ overflow: "hidden" }}
                    >
                      {item.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const { brand } = STUDIO_DATA;
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="footer-logo-wrap">
            <img src="/logo.png" alt="Harrington Studio Logo" className="footer-logo-img" />
          </span>
          <span>
            <strong>{brand.name}</strong> · Crafted by {brand.founder} · {brand.location} · Mon–Sat 9:30 AM – 8:30 PM IST
          </span>
        </div>
        <div className="footer-links">
          <Link to="/about">About</Link>
          <Link to="/services">Services</Link>
          <Link to="/pricing">Pricing</Link>
          <Link to="/work">Client Work</Link>
          <Link to="/contact">Contact</Link>
          <a
            href={`https://wa.me/${brand.phoneRaw}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
          <a href={`mailto:${brand.email}`}>Email</a>
          <a href={brand.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={brand.instagram} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
        </div>
        <div>© {new Date().getFullYear()} {brand.name}. All rights reserved.</div>
      </div>
      <div className="footer-wordmark" aria-hidden="true">
        HARRINGTON
      </div>
    </footer>
  );
}

export function WhatsAppFloat() {
  const { brand } = STUDIO_DATA;
  const href = `https://wa.me/${brand.phoneRaw}?text=${encodeURIComponent(
    "Hi Selvakumar, I would like to discuss a website project with Harrington Studio."
  )}`;

  return (
    <>
      <a
        className="wa-float"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Harrington Studio"
      >
        <MessageCircle size={20} />
        <span>WhatsApp Us</span>
      </a>

      <nav className="mobile-bottom-dock" aria-label="Quick contact actions">
        <a href={`tel:+${brand.phoneRaw}`} className="dock-btn">
          <Phone size={16} />
          <span>Call</span>
        </a>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="dock-btn dock-btn--wa"
        >
          <MessageCircle size={16} />
          <span>WhatsApp</span>
        </a>
        <Link to="/contact" className="dock-btn dock-btn--primary">
          <span>Get Quote</span>
          <ArrowUpRight size={15} />
        </Link>
      </nav>
    </>
  );
}
