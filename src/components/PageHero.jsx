export default function PageHero({
  eyebrow,
  titlePrefix,
  titleAccent,
  titleSuffix = "",
  lead,
  image,
  imageAlt,
  badge
}) {
  return (
    <section className="page-hero">
      <div className="container page-hero-grid">
        <div className="page-hero-copy">
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="page-hero-title">
            {titlePrefix} <span className="serif-italic">{titleAccent}</span>
            {titleSuffix ? ` ${titleSuffix}` : ""}
          </h1>
          <p className="page-hero-lead">{lead}</p>
        </div>

        <div className="page-hero-visual">
          <img src={image} alt={imageAlt} className="page-hero-img" />
          {badge && <span className="page-hero-badge">{badge}</span>}
        </div>
      </div>
    </section>
  );
}
