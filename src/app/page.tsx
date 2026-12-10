import type { Metadata } from "next";
import { withSocialMetadata } from "@/lib/site-metadata";
import { homePageJsonLd } from "@/lib/local-business-schema";
import { faqHome } from "@/lib/data";
import { euro, PRICES } from "@/lib/pricing";
import { SITE_URL } from "@/lib/site";
import Hero from "@/components/sections/Hero";
import SmartIjsFeature from "@/components/sections/SmartIjsFeature";
import OnlineOrdering from "@/components/sections/OnlineOrdering";
import WhatWeDo from "@/components/sections/WhatWeDo";
import ForWho from "@/components/sections/ForWho";
import HowItWorks from "@/components/sections/HowItWorks";
import CasesSection from "@/components/sections/CasesSection";
import HomePricing from "@/components/sections/HomePricing";
import FAQSection from "@/components/sections/FAQSection";
import CTASection from "@/components/sections/CTASection";
import FadeUp from "@/components/ui/FadeUp";

export const metadata: Metadata = withSocialMetadata({
  title: "Website of webshop laten maken | Brugge & West-Vlaanderen",
  description: `Website of webshop laten maken in Brugge, Oostkamp en West-Vlaanderen? Voor horeca, food en winkels. Vanaf ${euro(PRICES.basisSetup)} excl. btw.`,
  alternates: { canonical: SITE_URL },
  openGraph: {
    title: "Website of webshop laten maken | Brugge & West-Vlaanderen | Webamo",
    description:
      "Websites en webshops voor horeca, food en winkels in Brugge en West-Vlaanderen. Gevonden worden en online bestellingen binnenhalen.",
    url: SITE_URL,
  },
});

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqHome.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homePageJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Hero />
      <FadeUp>
        <SmartIjsFeature />
      </FadeUp>
      <FadeUp>
        <OnlineOrdering />
      </FadeUp>
      <FadeUp>
        <WhatWeDo />
      </FadeUp>
      <FadeUp>
        <ForWho />
      </FadeUp>
      <FadeUp>
        <CasesSection />
      </FadeUp>
      <FadeUp>
        <HomePricing />
      </FadeUp>
      <FadeUp>
        <HowItWorks />
      </FadeUp>
      <FadeUp>
        <FAQSection items={faqHome} />
      </FadeUp>
      <FadeUp>
        <CTASection />
      </FadeUp>
    </>
  );
}
