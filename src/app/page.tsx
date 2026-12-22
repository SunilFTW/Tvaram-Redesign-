import { Approach } from "@/components/home/approach";
import { CompanySection } from "@/components/home/company-section";
import { Hero } from "@/components/home/hero";
import { IndustriesSection } from "@/components/home/industries-section";
import { Portfolio } from "@/components/home/portfolio";
import { ServicesSection } from "@/components/home/services-section";
import { EcosystemExplorer } from "@/components/ecosystem/ecosystem-explorer";
import type { Metadata } from "next";
import { CtaPanel } from "@/components/ui/cta-panel";
import { JsonLd } from "@/components/ui/json-ld";
import { createMetadata, organizationJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Tvaram — Technology that connects the dots.",
  description: site.description,
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={organizationJsonLd} />
      <Hero />
      <EcosystemExplorer />
      <Portfolio />
      <Approach />
      <IndustriesSection />
      <ServicesSection />
      <CompanySection />
      <CtaPanel
        eyebrow="Start a conversation"
        title="Build what’s next with Tvaram."
        description="Whether you are cleaning a contact list, rethinking customer outreach or deploying infrastructure at scale, start with a conversation."
        primary={{ label: "Talk to our team", href: "/contact" }}
        secondary={{ label: "Explore the ecosystem", href: "/ecosystem" }}
      />
    </>
  );
}
