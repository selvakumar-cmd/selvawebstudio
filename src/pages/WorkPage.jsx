import ClientShowcase from "../components/ClientShowcase.jsx";
import CtaBanner from "../components/CtaBanner.jsx";
import FolderShowcase from "../components/FolderShowcase.jsx";
import { KineticText } from "../components/MotionPrimitives.jsx";
import PageHero from "../components/PageHero.jsx";
import { Process } from "../components/StudioSections.jsx";
import { usePageSeo } from "../hooks/usePageSeo";

export default function WorkPage({ onSelectSimilar }) {
  usePageSeo({
    title: "Client Work & 5/5 Verified Review | Harrington Studio",
    description:
      "Explore Harrington Studio’s live client launches: New Look Designer Studio (Chennai couture + Supabase CRM) and ChikaraTech (India, Malaysia & Japan EdTech + Enterprise IT platform).",
    path: "/work"
  });

  return (
    <>
      <PageHero
        eyebrow="Client Case Studies & Reviews"
        titlePrefix="Real launches engineered for"
        titleAccent="lasting trust."
        lead="Explore our live client platforms—including New Look Designer Studio (7-page couture + Supabase CRM) and ChikaraTech (cross-border Japanese school & enterprise IT hub)."
        image="/work-hero.jpg"
        imageAlt="Luxury dark and gold multi-device client showcase by Harrington Studio"
        badge="5 Featured Builds · 2 Live Launches · 5.0 ★"
      />

      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">01 / Interactive Archive</span>
            <h2 className="section-title">
              <KineticText text="Browse every build" />{" "}
              <span className="serif-italic">in one place.</span>
            </h2>
          </div>
          <FolderShowcase variant="work" onSelectSimilar={onSelectSimilar} />
        </div>
      </section>

      <ClientShowcase onSelectSimilar={onSelectSimilar} showNextBanner={true} sectionNum="02" />
      <Process sectionNum="03" />
      <CtaBanner />
    </>
  );
}
