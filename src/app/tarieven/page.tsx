import type { Metadata } from "next";
import Link from "next/link";
import { withSocialMetadata } from "@/lib/site-metadata";
import PricingGrid from "@/components/ui/PricingGrid";
import PricingCard from "@/components/ui/PricingCard";
import Button from "@/components/ui/Button";
import FAQSection from "@/components/sections/FAQSection";
import CTASection from "@/components/sections/CTASection";
import {
  automationPlan,
  faqPricing,
  sectorExtras,
  webshopAddon,
  websitePlans,
} from "@/lib/data";
import { euro, PRICES } from "@/lib/pricing";
import { SITE_URL } from "@/lib/site";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqPricing.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

const offersJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: [
    ...websitePlans.map((plan, i) => ({
      "@type": "Offer",
      position: i + 1,
      name: plan.name,
      price: plan.price.replace(/[^\d]/g, ""),
      priceCurrency: "EUR",
      description: plan.tagline,
      url: `${SITE_URL}/tarieven`,
    })),
    {
      "@type": "Offer",
      position: websitePlans.length + 1,
      name: "Webshop (uitbreiding)",
      price: String(PRICES.webshopSetupFrom),
      priceCurrency: "EUR",
      description: "Webshop bovenop een websitepakket, vanafprijs setup",
      url: `${SITE_URL}/tarieven`,
    },
  ],
};

export const metadata: Metadata = withSocialMetadata({
  title: "Tarieven",
  description: `Transparante prijzen: BASIS ${euro(PRICES.basisSetup)}, STARTER ${euro(PRICES.starterSetup)}, GROEI ${euro(PRICES.groeiSetup)} excl. btw. Webshop vanaf +${euro(PRICES.webshopSetupFrom)}. Domein, hosting en onderhoud inbegrepen.`,
  alternates: { canonical: `${SITE_URL}/tarieven` },
  openGraph: {
    title: "Tarieven",
    description: `Website vanaf ${euro(PRICES.basisSetup)} excl. btw. Webshop als uitbreiding. Duidelijke pakketten voor lokale zaken in West-Vlaanderen.`,
    url: `${SITE_URL}/tarieven`,
  },
});

export default function TarievenPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(offersJsonLd) }}
      />

      <section className="max-w-[1120px] mx-auto px-5 pt-16 pb-12 md:pt-24 text-center">
        <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#9CA3AF] mb-4">
          Tarieven
        </div>
        <h1 className="font-bold text-[40px] md:text-[52px] tracking-[-0.03em] leading-[1.05] mb-5">
          Transparante prijzen.
          <br />
          Geen verrassingen.
        </h1>
        <p className="text-[16px] text-[#6B7280] leading-[1.65] max-w-[520px] mx-auto">
          Domein, hosting en onderhoud inbegrepen. Geen verrassingen.
        </p>
      </section>

      <section className="max-w-[1120px] mx-auto px-5 pb-12 md:pb-16">
        <PricingGrid plans={websitePlans} />
      </section>

      {/* Webshop addon - geen 4e pakketkaart */}
      <section className="max-w-[1120px] mx-auto px-5 pb-12 md:pb-16">
        <div className="rounded-[20px] border border-[#E5E7EB] bg-white p-7 md:p-10">
          <div className="grid grid-cols-1 md:grid-cols-[1.2fr_0.8fr] gap-8 items-start">
            <div>
              <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#9CA3AF] mb-3">
                Uitbreiding
              </div>
              <h2 className="font-bold text-[26px] md:text-[30px] tracking-[-0.02em] leading-[1.2] mb-3">
                {webshopAddon.title}
              </h2>
              <p className="text-[18px] font-semibold text-[#0A0A0A] mb-1">
                {webshopAddon.setupLabel}
              </p>
              <p className="text-[14px] text-[#6B7280] mb-6">
                {webshopAddon.monthlyLabel}
              </p>
              <ul className="space-y-[10px] mb-6">
                {webshopAddon.features.map((f) => (
                  <li key={f} className="flex items-start gap-[9px]">
                    <svg
                      className="w-[15px] h-[15px] mt-[1px] shrink-0 text-[#2563EB]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span className="text-[14px] text-[#374151] leading-[1.5]">{f}</span>
                  </li>
                ))}
              </ul>
              <p className="text-[13px] text-[#6B7280] leading-[1.6] mb-6">
                {webshopAddon.note}
              </p>
              <Button href={webshopAddon.ctaHref} variant="primary" size="md">
                {webshopAddon.cta}
              </Button>
            </div>
            <div className="rounded-[14px] bg-[#F5F5F5] border border-[#E5E7EB] p-6 text-[13px] text-[#6B7280] leading-[1.65]">
              Kassakoppeling is nooit standaard inbegrepen. We bekijken per
              kassasysteem wat mogelijk is, op aanvraag.
            </div>
          </div>
        </div>
      </section>

      {/* Sector extras */}
      <section className="bg-[#F5F5F5]">
        <div className="max-w-[1120px] mx-auto px-5 py-14 md:py-16">
          <div className="mb-8 max-w-[560px]">
            <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#9CA3AF] mb-3">
              Extra&apos;s
            </div>
            <h2 className="font-bold text-[26px] md:text-[30px] tracking-[-0.02em] leading-[1.2]">
              Extra&apos;s voor jouw sector
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {sectorExtras.map((col) => (
              <div
                key={col.id}
                className="rounded-[16px] border border-[#E5E7EB] bg-white p-7"
              >
                <h3 className="font-semibold text-[17px] tracking-[-0.01em] mb-4">
                  {col.title}
                </h3>
                <ul className="space-y-[10px]">
                  {col.items.map((item) => (
                    <li key={item} className="flex items-start gap-[9px]">
                      <svg
                        className="w-[15px] h-[15px] mt-[2px] shrink-0 text-[#2563EB]"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <span className="text-[14px] text-[#374151] leading-[1.5]">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Automation */}
      <section className="max-w-[1120px] mx-auto px-5 py-14 md:py-16">
        <div className="mb-8 max-w-[560px]">
          <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#9CA3AF] mb-3">
            Automation
          </div>
          <h2 className="font-bold text-[26px] md:text-[30px] tracking-[-0.02em] leading-[1.2]">
            Automatisatie zonder nieuwe website
          </h2>
        </div>
        <div className="max-w-[420px]">
          <PricingCard plan={automationPlan} />
        </div>
      </section>

      <section>
        <div className="max-w-[720px] mx-auto px-5 py-12 text-center">
          <p className="text-[14px] text-[#6B7280] leading-[1.7] mb-3">
            Twijfel je welk pakket past? Plan een gratis gesprek. We bekijken
            samen wat je echt nodig hebt.
          </p>
          <p className="text-[14px] text-[#6B7280] leading-[1.7] mb-3">
            Meer over{" "}
            <Link
              href="/webdesign-brugge"
              className="font-medium text-[#2563EB] hover:underline"
            >
              website laten maken in Brugge
            </Link>
            .
          </p>
          <p className="text-[14px] text-[#6B7280] leading-[1.7]">
            Liever eerst een voorstel op maat?{" "}
            <Link
              href="/offerte-website"
              className="font-medium text-[#2563EB] hover:underline"
            >
              Vraag een offerte voor je website aan
            </Link>
            .
          </p>
        </div>
      </section>

      <FAQSection items={faqPricing} />
      <CTASection />
    </>
  );
}
