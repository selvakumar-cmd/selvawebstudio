import ClientShowcase from "../components/ClientShowcase.jsx";
import CtaBanner from "../components/CtaBanner.jsx";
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

      <ClientShowcase onSelectSimilar={onSelectSimilar} showNextBanner={true} sectionNum="01" />
      <Process sectionNum="02" />
      <CtaBanner />
    </>
  );
}
