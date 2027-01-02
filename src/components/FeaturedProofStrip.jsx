import { Star } from "lucide-react";
import { STUDIO_DATA } from "../data/studioData";
import FolderShowcase from "./FolderShowcase.jsx";
import { KineticText } from "./MotionPrimitives.jsx";

export default function FeaturedProofStrip({ sectionNum = "01" }) {
  const { reviews } = STUDIO_DATA;
  const featuredReview = reviews[0];

  return (
    <section id="featured-proof" className="section proof-strip-section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">{sectionNum} / Selected Work</span>
          <h2 className="section-title">
            <KineticText text="Our work." />{" "}
            <span className="serif-italic">Explore the archive.</span>
          </h2>
        </div>

        <FolderShowcase variant="home" />

        {featuredReview && (
          <figure className="proof-review-bar">
            <div className="proof-review-stars" aria-label="Rated 5 out of 5 stars">
              <div className="proof-stars-row">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" />
                ))}
              </div>
              <strong>5.0 / 5.0 Verified</strong>
            </div>
            <blockquote className="proof-review-quote">
              “Just two days later, he reached out with a first look, and I was genuinely surprised
              by the quality of his work... 5/5.”
            </blockquote>
            <figcaption className="proof-review-author">
              <strong>{featuredReview.clientName}</strong>
              <span>{featuredReview.clientRole}</span>
            </figcaption>
          </figure>
        )}
      </div>
    </section>
  );
}
