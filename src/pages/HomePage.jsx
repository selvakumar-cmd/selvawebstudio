import CtaBanner from "../components/CtaBanner.jsx";
import Hero from "../components/Hero.jsx";
import { Packages, Process } from "../components/StudioSections.jsx";
import { usePageSeo } from "../hooks/usePageSeo";

export default function HomePage({ onSelectPackage }) {
  usePageSeo({
    title: "Selva Web Studio | Budget Web Designer & Custom Websites in Chennai, India",
    description:
      "Selva Web Studio by Selvakumar S is a budget-friendly web designer in Chennai delivering luxury business websites, WhatsApp booking flows, e-commerce catalogs, and live Admin CRMs in days.",
    path: "/"
  });
  return (
    <>
      <Hero />
      <Process sectionNum="01" />
      <Packages onSelectPackage={onSelectPackage} sectionNum="02" />
      <CtaBanner />
    </>
  );
}
