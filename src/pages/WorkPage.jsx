import ClientShowcase from "../components/ClientShowcase.jsx";
import CtaBanner from "../components/CtaBanner.jsx";
import PageHero from "../components/PageHero.jsx";
import { Process } from "../components/StudioSections.jsx";
import { usePageSeo } from "../hooks/usePageSeo";

export default function WorkPage({ onSelectSimilar }) {
  usePageSeo({
    title: "Client Work & 5/5 Verified Review | Selva Web Studio",
    description:
      "See how Selva Web Studio launched the 7-page New Look Designer Studio website, 404+ gallery archive, and live Admin CRM in one week with a verified 5/5 client rating.",
    path: "/work"
  });

  return (
    <>
      <PageHero
        eyebrow="Client Case Studies & Reviews"
        titlePrefix="Real launches engineered for"
        titleAccent="lasting trust."
        lead="Explore our flagship client launch—built from first look in 2 days to full production launch in one week, backed by a verified 5/5 client review."
        image="/work-hero.jpg"
        imageAlt="Luxury dark and gold multi-device client showcase by Selva Web Studio"
        badge="5.0 ★ Verified Client Launch"
      />

      <ClientShowcase onSelectSimilar={onSelectSimilar} showNextBanner={true} sectionNum="01" />
      <Process sectionNum="02" />
      <CtaBanner />
    </>
  );
}
