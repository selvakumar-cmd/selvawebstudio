import { Link } from "react-router-dom";
import { STUDIO_DATA } from "../data/studioData";

export default function CtaBanner() {
  const { brand } = STUDIO_DATA;
  const waHref = `https://wa.me/${brand.phoneRaw}?text=${encodeURIComponent(
    "Hi Selvakumar, I visited Harrington Studio and want to start a website project for my business."
  )}`;

  return (
    <section className="section section--tight">
      <div className="container">
        <div className="cta-banner">
          <div>
            <span className="eyebrow">Ready to Start</span>
            <h2>
              Let’s build something <span className="serif-italic">simple &amp; effective.</span>
            </h2>
            <p>First interactive draft in 48 hours — built directly with {brand.founder}.</p>
          </div>
          <div className="cta-banner-actions">
            <Link to="/pricing" className="btn btn--primary">
              Estimate Price
            </Link>
            <Link to="/contact" className="btn btn--secondary">
              Get a Quote
            </Link>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--secondary"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
