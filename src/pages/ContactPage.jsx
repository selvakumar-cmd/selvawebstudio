import { Faq } from "../components/FaqAndFooter.jsx";
import PageHero from "../components/PageHero.jsx";
import QuoteBuilder from "../components/QuoteBuilder.jsx";
import { usePageSeo } from "../hooks/usePageSeo";

export default function ContactPage({
  scope,
  setScope,
  onNotify,
  currency,
  onChangeCurrency
}) {
  usePageSeo({
    title: "Request a Project Quote | Contact Selva Web Studio",
    description:
      "Request transparent, direct-founder pricing from Selva Web Studio. Use our interactive scope builder to send your project brief directly via WhatsApp (+91 88380 38576) or Email.",
    path: "/contact"
  });

  return (
    <>
      <PageHero
        eyebrow="Start a Project"
        titlePrefix="Get your custom"
        titleAccent="project brief"
        titleSuffix="& quote."
        lead="Select what you’re building below and send your structured brief directly to Selvakumar S on WhatsApp or Email—expect transparent, direct-founder pricing within 24 hours."
        image="/contact-hero.jpg"
        imageAlt="Selva Web Studio concierge consultation and bespoke project kickoff"
        badge="48-Hour First Draft Guarantee"
      />

      <QuoteBuilder
        scope={scope}
        setScope={setScope}
        onNotify={onNotify}
        sectionNum="01"
        currency={currency}
        onChangeCurrency={onChangeCurrency}
      />
      <Faq sectionNum="02" />
    </>
  );
}
