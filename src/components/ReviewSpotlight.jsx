import { Star } from "lucide-react";
import { STUDIO_DATA } from "../data/studioData";

export default function ReviewSpotlight() {
  const review = STUDIO_DATA.reviews[0];
  if (!review) return null;

  return (
    <article className="review-card" aria-label="Verified Client Review">
      <div className="review-top">
        <div className="review-stars" aria-label="5 out of 5 stars">
          {[1, 2, 3, 4, 5].map((n) => (
            <Star key={n} size={17} fill="currentColor" strokeWidth={1.5} />
          ))}
          <span style={{ marginLeft: "0.35rem" }}>{review.rating} Client Rating</span>
        </div>
        <span className="review-verified">{review.badge}</span>
      </div>

      <blockquote className="review-quote">“{review.quote}”</blockquote>

      <div className="review-footer">
        <div className="review-author">
          <div className="review-avatar" aria-hidden="true">
            SH
          </div>
          <div>
            <strong>{review.clientName}</strong>
            <span>
              {review.clientRole} · {review.location}
            </span>
          </div>
        </div>

        <div className="review-tags">
          {review.deliveryTags.map((tag) => (
            <span key={tag} className="chip">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
