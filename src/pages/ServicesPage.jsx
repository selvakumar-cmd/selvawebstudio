import CtaBanner from "../components/CtaBanner.jsx";
import PageHero from "../components/PageHero.jsx";
import Services from "../components/Services.jsx";
import { Industries, Packages } from "../components/StudioSections.jsx";
import { usePageSeo } from "../hooks/usePageSeo";

export default function ServicesPage({ onSelectPackage }) {
  usePageSeo({
    title: "Budget Web Design Services & Packages | Selva Web Studio",
    description:
      "Explore affordable business websites, e-commerce booking sites, custom Admin CRMs, AI assistants, and KPI dashboards built by Selva Web Studio in Chennai.",
    path: "/services"
  });

  return (
    <>
      <PageHero
        eyebrow="Studio Services & Budget Packages"
        titlePrefix="Websites, bookings,"
        titleAccent="Admin CRMs"
        titleSuffix="& AI systems."
        lead="From budget-friendly business websites to cloud-synced customer CRMs, e-commerce catalogs, AI assistants, and analytics dashboards—engineered cleanly without agency markups."
        image="/services-hero.jpg"
        imageAlt="Selva Web Studio luxury 3D web interface, CRM and automation architecture"
        badge="06 Core Studio Capabilities"
      />

      <Services sectionNum="01" />
      <Industries sectionNum="02" />
      <Packages onSelectPackage={onSelectPackage} sectionNum="03" />
      <CtaBanner />
    </>
  );
}
