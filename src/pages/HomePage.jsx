import CtaBanner from "../components/CtaBanner.jsx";
import Hero from "../components/Hero.jsx";
import { OrbitMetricsSection } from "../components/MotionPrimitives.jsx";
import { Packages, Process } from "../components/StudioSections.jsx";
import { STUDIO_DATA } from "../data/studioData";
import { usePageSeo } from "../hooks/usePageSeo";

export default function HomePage({ onSelectPackage }) {
  usePageSeo({
    title: "Selva Web Studio | High-Converting Web & CRM Systems — Chennai & Global",
    description:
      "Selva Web Studio by Selvakumar S builds high-converting web & CRM systems, luxury brand websites, and WhatsApp booking flows with 48-hour first drafts and transparent, direct-founder pricing.",
    path: "/"
  });
  return (
    <>
      <Hero />
      <OrbitMetricsSection items={STUDIO_DATA.heroMetrics} />
      <Process sectionNum="01" />
      <Packages onSelectPackage={onSelectPackage} sectionNum="02" />
      <CtaBanner />
    </>
  );
}
