import CtaBanner from "../components/CtaBanner.jsx";
import EditorialMetricsLedger from "../components/EditorialMetricsLedger.jsx";
import FeaturedProofStrip from "../components/FeaturedProofStrip.jsx";
import Hero from "../components/Hero.jsx";
import QuickCallbackSection from "../components/QuickCallbackSection.jsx";
import { Packages, Process } from "../components/StudioSections.jsx";
import { usePageSeo } from "../hooks/usePageSeo";

export default function HomePage({ onSelectPackage }) {
  usePageSeo({
    title: "Harrington Studio | Bespoke Web & CRM Engineering — Chennai & Worldwide",
    description:
      "Harrington Studio by Selvakumar S — independent web & CRM engineering practice building high-converting brand websites, e-commerce, and custom Admin CRMs with 48-hour first drafts.",
    path: "/"
  });

  return (
    <>
      <Hero />
      <EditorialMetricsLedger />
      <FeaturedProofStrip sectionNum="01" />
      <Process sectionNum="02" />
      <Packages onSelectPackage={onSelectPackage} sectionNum="03" />
      <QuickCallbackSection sectionNum="04" />
      <CtaBanner />
    </>
  );
}
