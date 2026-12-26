import { ArrowUpRight, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { STUDIO_DATA } from "../data/studioData";
import { KineticText } from "./MotionPrimitives.jsx";

export default function FeaturedProofStrip({ sectionNum = "01" }) {
  const { clientProjects, reviews } = STUDIO_DATA;
  const featuredReview = reviews[0];

  return (
    <section id="featured-proof" className="section proof-strip-section">
      <div className="container">
        <div className="section-header section-header--split">
          <div>
            <span className="eyebrow">{sectionNum} / Proven Launches &amp; Showcases</span>
            <h2 className="section-title">
              <KineticText text="Real builds visitors can" />{" "}
              <span className="serif-italic">open right now.</span>
            </h2>
          </div>
          <Link to="/work" className="btn btn--secondary btn--sm proof-all-btn">
            Explore All {clientProjects.length} Case Studies <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="proof-grid">
          {clientProjects.map((project) => {
            const isLiveClient = /client launch/i.test(project.badge);
            return (
              <a
                key={project.id}
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="proof-card"
              >
                <div className="proof-thumb-wrap">
                  <img
                    src={project.previewImage}
                    alt={`${project.title} preview`}
                    className="proof-thumb"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className={`proof-pill ${isLiveClient ? "is-client" : ""}`}>
                    {isLiveClient ? "Live Client" : "Showcase"}
                  </span>
                </div>
                <div className="proof-meta">
                  <div>
                    <strong>{project.title}</strong>
                    <span>{project.metrics[0]?.value} · {project.metrics[1]?.value}</span>
                  </div>
                  <ArrowUpRight size={16} className="proof-arrow" />
                </div>
              </a>
            );
          })}
        </div>

        {featuredReview && (
          <div className="proof-review-bar">
            <div className="proof-review-stars" aria-label="Rated 5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={14} fill="currentColor" />
              ))}
              <strong>5.0 / 5.0</strong>
            </div>
            <p className="proof-review-quote">
              “Just two days later, he reached out with a first look, and I was genuinely surprised
              by the quality of his work... completely satisfied and give him a 5/5.”
            </p>
            <div className="proof-review-author">
              <strong>{featuredReview.clientName}</strong>
              <span>{featuredReview.clientRole}</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
