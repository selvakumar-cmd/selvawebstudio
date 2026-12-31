import CtaBanner from "../components/CtaBanner.jsx";
import EditorialMetricsLedger from "../components/EditorialMetricsLedger.jsx";
import FeaturedProofStrip from "../components/FeaturedProofStrip.jsx";
import Hero from "../components/Hero.jsx";
import { usePageSeo } from "../hooks/usePageSeo";

export default function HomePage() {
  usePageSeo({
    title: "Harrington Studio | Bespoke Web & CRM Engineering — Chennai & Worldwide",
    description:
      "Harrington Studio by Selvakumar S — clean, fast websites, booking flows & custom Admin CRMs with 48-hour first drafts and clear, direct-founder pricing.",
    path: "/"
  });

  return (
    <>
      <Hero />
      <EditorialMetricsLedger />
      <FeaturedProofStrip sectionNum="01" />
      <CtaBanner />
    </>
  );
}
