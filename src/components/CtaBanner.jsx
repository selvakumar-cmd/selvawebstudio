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
            <span className="eyebrow">Ready to Launch</span>
            <h2>
              Let’s turn your business into a{" "}
              <span className="serif-italic">high-converting digital brand.</span>
            </h2>
            <p>
              See your first interactive draft in 48 hours and go live cleanly—built directly with{" "}
              {brand.founder}.
            </p>
          </div>
          <div className="cta-banner-actions">
            <Link to="/contact" className="btn btn--primary">
              Get Your Custom Quote
            </Link>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--secondary"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
