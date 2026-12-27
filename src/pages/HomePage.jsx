import CtaBanner from "../components/CtaBanner.jsx";
import FeaturedProofStrip from "../components/FeaturedProofStrip.jsx";
import Hero from "../components/Hero.jsx";
import { OrbitMetricsSection } from "../components/MotionPrimitives.jsx";
import QuickCallbackSection from "../components/QuickCallbackSection.jsx";
import { Packages, Process } from "../components/StudioSections.jsx";
import { STUDIO_DATA } from "../data/studioData";
import { usePageSeo } from "../hooks/usePageSeo";

export default function HomePage({ onSelectPackage }) {
  usePageSeo({
    title: "Harrington Studio | Best Web Developer in Chennai — React & CRM Systems",
    description:
      "Harrington Studio by Selvakumar S — freelance React & CRM developer in Chennai building high-converting websites, e-commerce, and custom Admin CRMs with 48-hour first drafts.",
    path: "/"
  });
  return (
    <>
      <Hero />
      <OrbitMetricsSection items={STUDIO_DATA.heroMetrics} />
      <FeaturedProofStrip sectionNum="01" />
      <Process sectionNum="02" />
      <Packages onSelectPackage={onSelectPackage} sectionNum="03" />
      <QuickCallbackSection sectionNum="04" />
      <CtaBanner />
    </>
  );
}
