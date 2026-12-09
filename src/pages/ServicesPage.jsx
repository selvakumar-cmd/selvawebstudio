import CtaBanner from "../components/CtaBanner.jsx";
import PageHero from "../components/PageHero.jsx";
import Services from "../components/Services.jsx";
import { Industries, Packages } from "../components/StudioSections.jsx";
import { usePageSeo } from "../hooks/usePageSeo";

export default function ServicesPage({ onSelectPackage, currency, onChangeCurrency }) {
  usePageSeo({
    title: "High-Converting Web & CRM Services | Selva Web Studio",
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
        imageAlt="Selva Web Studio luxury 3D web interface, CRM and automation architecture"
        badge="06 Core Studio Capabilities"
      />

      <Services sectionNum="01" />
      <Industries sectionNum="02" />
      <Packages
        onSelectPackage={onSelectPackage}
        sectionNum="03"
        currency={currency}
        onChangeCurrency={onChangeCurrency}
      />
      <CtaBanner />
    </>
  );
}
