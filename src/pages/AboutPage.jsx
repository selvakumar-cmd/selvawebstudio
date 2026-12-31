import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import CtaBanner from "../components/CtaBanner.jsx";
import { KineticText } from "../components/MotionPrimitives.jsx";
import PageHero from "../components/PageHero.jsx";
import ReviewSpotlight from "../components/ReviewSpotlight.jsx";
import { STUDIO_DATA } from "../data/studioData";
import { usePageSeo } from "../hooks/usePageSeo";

export default function AboutPage() {
  const { about, brand } = STUDIO_DATA;

  usePageSeo({
    title: "About Selvakumar S | Harrington Studio — High-Converting Web & CRM Systems",
    description:
      "Meet Selvakumar S, founder of Harrington Studio. Independent full-stack web & CRM engineer delivering reliable 48-hour drafts, rapid launches, and transparent, direct-founder pricing.",
    path: "/about"
  });

  return (
    <>
      <PageHero
        eyebrow={about.eyebrow}
        titlePrefix="Built from home with"
        titleAccent="zero overhead,"
        titleSuffix="and luxury craft."
        lead={about.lead}
        image="/about-hero.jpg"
        imageAlt="Selvakumar S independent home desk web design setup in Chennai"
        badge="Home Desk Setup · Chennai"
      />

      <section className="section">
        <div className="container about-grid">
          <div className="about-story">
            <span className="eyebrow">01 / Founder’s Story</span>
            <h2 className="section-title">
              Why {brand.founder} started <span className="serif-italic">Harrington Studio.</span>
            </h2>
            {about.storyParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.85rem", marginTop: "0.5rem" }}>
              <Link to="/contact" className="btn btn--primary">
                Book a Discovery Call
              </Link>
              <a
                href={brand.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary"
              >
                Connect on LinkedIn <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          <aside className="founder-card">
            <div className="founder-photo-wrap">
              <img
                src="/founder.jpg"
                alt="Selvakumar S — Founder & Principal Web Architect at Harrington Studio"
                className="founder-photo-img"
                loading="lazy"
                decoding="async"
              />
              <div className="founder-photo-caption">
                <div>
                  <strong>{brand.founder}</strong>
                  <span>{brand.founderRole}</span>
                  <span className="founder-photo-loc">{brand.location}</span>
                </div>
                <span className="founder-mini-crest">
                  <img src="/logo.png" alt="Harrington Studio Crest" />
                </span>
              </div>
            </div>

            <div className="founder-stats-grid">
              {about.founderStats.map((stat) => (
                <div key={stat.label} className="founder-stat">
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>

            <div className="hero-panel-item">
              <div>
                <strong>Direct Access · Zero Middlemen</strong>
                <span>
                  WhatsApp {brand.phoneDisplay} or email {brand.email} directly for quotes,
                  mockups, and launch support.
                </span>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="section section--tight" id="team">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">02 / Collaborating Talent</span>
            <h2 className="section-title">
              <KineticText text="Key engineer we" />{" "}
              <span className="serif-italic">build with.</span>
            </h2>
          </div>

          <div className="team-grid">
            {about.collaborators.map((member) => (
              <article key={member.id} className="team-card">
                <div className="team-avatar-wrap">
                  <img
                    src={member.photo}
                    alt={`${member.name} — ${member.role}`}
                    className="team-avatar-img"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="team-card-body">
                  <h3 className="team-name">{member.name}</h3>
                  <p className="team-role">{member.role}</p>
                  <p className="team-bio">{member.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">03 / How We Operate</span>
            <h2 className="section-title">
              Four standards behind every <span className="serif-italic">client launch.</span>
            </h2>
          </div>

          <div className="principles-grid">
            {about.principles.map((item) => (
              <article key={item.num} className="principle-card">
                <span className="service-num">{item.num}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">04 / Client Proof</span>
            <h2 className="section-title">
              Honest words from a <span className="serif-italic">verified client.</span>
            </h2>
          </div>
          <ReviewSpotlight />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
