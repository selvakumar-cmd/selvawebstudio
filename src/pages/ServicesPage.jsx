import AdvancedSolutions from "../components/AdvancedSolutions.jsx";
import CtaBanner from "../components/CtaBanner.jsx";
import PageHero from "../components/PageHero.jsx";
import Services from "../components/Services.jsx";
import { Industries, Packages, Process } from "../components/StudioSections.jsx";
import { usePageSeo } from "../hooks/usePageSeo";

export default function ServicesPage({ onSelectPackage }) {
  usePageSeo({
    title: "High-Converting Web & CRM Services | Harrington Studio",
    description:
      "Explore high-converting business websites, e-commerce booking sites, custom Admin CRMs, AI assistants, and KPI dashboards with transparent, direct-founder pricing.",
    path: "/services"
  });

  return (
    <>
      <PageHero
        eyebrow="Studio Services &amp; Transparent Packages"
        titlePrefix="Websites, bookings,"
        titleAccent="Admin CRMs"
        titleSuffix="& AI systems."
        lead="From high-converting brand websites to cloud-synced customer CRMs, e-commerce catalogs, AI assistants, and analytics dashboards—engineered cleanly with transparent, direct-founder pricing."
        image="/services-hero.jpg"
        imageAlt="Harrington Studio luxury 3D web interface, CRM and automation architecture"
        badge="06 Core Studio Capabilities"
      />

      <Services sectionNum="01" />
      <Process sectionNum="02" />
      <Industries sectionNum="03" />
      <Packages onSelectPackage={onSelectPackage} sectionNum="04" />
      <AdvancedSolutions sectionNum="05" />
      <CtaBanner />
    </>
  );
}
