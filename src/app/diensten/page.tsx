import type { Metadata } from "next";
import Button from "@/components/ui/Button";
import CTASection from "@/components/sections/CTASection";
import { agents } from "@/lib/agents";
import { automationServices } from "@/lib/data";
import { euro, PRICES } from "@/lib/pricing";
import { SITE_URL } from "@/lib/site";
import { withSocialMetadata } from "@/lib/site-metadata";
import Link from "next/link";

export const metadata: Metadata = withSocialMetadata({
  title: "Diensten",
  description:
    "Website, webshop (eventueel gekoppeld aan je kassa) en automations voor horeca, food en winkels in West-Vlaanderen.",
  alternates: { canonical: `${SITE_URL}/diensten` },
  openGraph: {
    title: "Diensten",
    description:
      "Website, webshop en automations voor lokale zaken in Brugge en West-Vlaanderen. Kassakoppeling op aanvraag.",
    url: `${SITE_URL}/diensten`,
  },
});

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Webdesign, webshop & automations",
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: { "@type": "AdministrativeArea", name: "West-Vlaanderen" },
  serviceType: [
    "Webdesign",
    "Webshop ontwikkeling",
    "Kassakoppeling",
    "Marketing automatisatie",
    "Lead automatisatie",
    "Lokale SEO",
  ],
  url: `${SITE_URL}/diensten`,
};

const diensten = [
  {
    id: "website",
    tag: "Website",
    title: "Gevonden worden in Google",
    body: "Een snelle, mobiele site die toont wat je doet en bezoekers laat bellen, mailen of bestellen. Gebouwd om te converteren, geen standaardtemplate.",
    bullets: [
      "Mobiel-first design",
      "Lokale SEO-basis",
      "Contactformulier met bevestiging",
      "Snel laden (Core Web Vitals)",
      "Domein, hosting en onderhoud inbegrepen in het pakket",
    ],
  },
  {
    id: "webshop",
    tag: "Webshop & bestellen",
    title: "Online verkopen, eventueel gekoppeld aan je kassa",
    body: "Bestellingen, admin en betalingen. Je houdt je bestaande kassa; een koppeling is mogelijk op aanvraag, nooit standaard inbegrepen.",
    bullets: [
      `Webshop op maat (vanaf +${euro(PRICES.webshopSetupFrom)})`,
      "Mollie of Stripe, of betalen bij afhaling",
      "Admin voor producten en bestellingen",
      "Kassakoppeling: op aanvraag",
      "Nieuwsbrief en kortingscodes: op aanvraag",
    ],
  },
  {
    id: "automatisatie",
    tag: "Automations",
    title: automationServices.title,
    body: automationServices.body,
    bullets: automationServices.bullets,
  },
];

export default function DienstenPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      {/* Header */}
      <section className="max-w-[1120px] mx-auto px-5 pt-16 pb-12 md:pt-24">
        <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#9CA3AF] mb-4">Diensten</div>
        <h1 className="font-bold text-[40px] md:text-[52px] tracking-[-0.03em] leading-[1.05] mb-5 max-w-[700px]">
          Website, webshop
          <br />
          en automations
        </h1>
        <p className="text-[16px] text-[#6B7280] leading-[1.65] max-w-[520px]">
          Voor lokale zaken die meer klanten willen en online willen verkopen,
          met minder administratie.
        </p>
      </section>

      {/* Diensten */}
      {diensten.map(({ id, tag, title, body, bullets }, i) => (
        <section
          key={id}
          id={id}
          className={i % 2 === 1 ? "bg-[#F5F5F5]" : ""}
        >
          <div className="max-w-[1120px] mx-auto px-5 py-16 md:py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className={i % 2 === 1 ? "md:order-2" : ""}>
              <span className="inline-block text-[10px] font-semibold tracking-[0.1em] uppercase text-[#2563EB] bg-[rgba(37,99,235,.08)] px-[9px] py-[4px] rounded-full mb-5">
                {tag}
              </span>
              <h2 className="font-bold text-[28px] md:text-[34px] tracking-[-0.025em] leading-[1.15] mb-4">{title}</h2>
              <p className="text-[15px] text-[#6B7280] leading-[1.65] mb-6">{body}</p>
              {id === "website" && (
                <p className="text-[14px] text-[#6B7280] leading-[1.65] mb-6">
                  <Link
                    href="/webdesign-brugge"
                    className="font-medium text-[#2563EB] hover:underline"
                  >
                    Website laten maken in Brugge
                  </Link>
                  {" · "}
                  <Link
                    href="/offerte-website"
                    className="font-medium text-[#2563EB] hover:underline"
                  >
                    Offerte website aanvragen
                  </Link>
                </p>
              )}
              <Button href="/contact" variant="primary" size="md">Vraag vrijblijvend aan</Button>
            </div>
            <div className={`bg-white rounded-[16px] border border-[#E5E7EB] p-7 ${i % 2 === 1 ? "md:order-1" : ""}`}>
              <ul className="space-y-[12px]">
                {bullets.map((b) => (
                  <li key={b} className="flex items-start gap-[10px]">
                    <svg className="w-[15px] h-[15px] mt-[2px] shrink-0 text-[#2563EB]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span className="text-[14px] text-[#374151]">{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ))}

      {/* AI-Agents intro */}
      <section id="agents" className="bg-[#F5F5F5] scroll-mt-24">
        <div className="max-w-[1120px] mx-auto px-5 py-16 md:py-20">
          <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#9CA3AF] mb-3">
            AI-Agents
          </div>
          <h2 className="font-bold text-[28px] md:text-[34px] tracking-[-0.025em] leading-[1.15] mb-4 max-w-[640px]">
            Onze AI-Agents
          </h2>
          <p className="text-[15px] text-[#6B7280] leading-[1.65] max-w-[640px]">
            Vier flows die op de achtergrond meedraaien. Bij offertes en mails keur jij altijd zelf goed
            vóór er iets uitgaat. Bovenop je Leadmachine of CRM draaien deze agents automatisch door,
            elk apart aan te vragen.
          </p>
        </div>
      </section>

      {/* AI-Agents detail */}
      {agents.map(({ id, tag, title, detailBody, bullets }, i) => (
        <section
          key={id}
          id={id}
          className={`scroll-mt-24 ${i % 2 === 0 ? "" : "bg-[#F5F5F5]"}`}
        >
          <div className="max-w-[1120px] mx-auto px-5 py-16 md:py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className={i % 2 === 1 ? "md:order-2" : ""}>
              <span className="inline-block text-[10px] font-semibold tracking-[0.1em] uppercase text-[#2563EB] bg-[rgba(37,99,235,.08)] px-[9px] py-[4px] rounded-full mb-5">
                {tag}
              </span>
              <h2 className="font-bold text-[28px] md:text-[34px] tracking-[-0.025em] leading-[1.15] mb-4">
                {title}
              </h2>
              <p className="text-[15px] text-[#6B7280] leading-[1.65] mb-6">{detailBody}</p>
              <Button href="/contact" variant="primary" size="md">
                Vraag vrijblijvend aan
              </Button>
            </div>
            <div className={`bg-white rounded-[16px] border border-[#E5E7EB] p-7 ${i % 2 === 1 ? "md:order-1" : ""}`}>
              <ul className="space-y-[12px]">
                {bullets.map((b) => (
                  <li key={b} className="flex items-start gap-[10px]">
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
                    <span className="text-[14px] text-[#374151]">{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ))}

      <section className="max-w-[1120px] mx-auto px-5 py-12">
        <div className="flex flex-wrap gap-x-6 gap-y-3 text-[14px] font-medium">
          <Link href="/webshop-laten-maken" className="text-[#2563EB] hover:underline">
            Webshop laten maken →
          </Link>
          <Link href="/website-voor-horeca" className="text-[#2563EB] hover:underline">
            Website voor horeca &amp; food →
          </Link>
          <Link href="/website-voor-vakmannen" className="text-[#2563EB] hover:underline">
            Website voor vakmannen →
          </Link>
          <Link href="/tarieven" className="text-[#2563EB] hover:underline">
            Tarieven →
          </Link>
        </div>
      </section>

      <CTASection />
    </>
  );
}
