import type { Metadata } from "next";
import Link from "next/link";
import Button from "@/components/ui/Button";
import FAQSection from "@/components/sections/FAQSection";
import CTASection from "@/components/sections/CTASection";
import { withSocialMetadata } from "@/lib/site-metadata";
import { euro, PRICES } from "@/lib/pricing";
import { SITE_URL } from "@/lib/site";
import type { FaqItem } from "@/lib/data";

export const metadata: Metadata = withSocialMetadata({
  title: {
    absolute: "Webshop laten maken Brugge & West-Vlaanderen | Webamo",
  },
  description: `Webshop laten maken voor je lokale zaak in Brugge en West-Vlaanderen. Online bestellen, afhalen of leveren, beheerpaneel. Vanaf +${euro(PRICES.webshopSetupFrom)} bovenop een website. Kassakoppeling op aanvraag.`,
  alternates: { canonical: `${SITE_URL}/webshop-laten-maken` },
  openGraph: {
    title: "Webshop laten maken Brugge & West-Vlaanderen | Webamo",
    description: `Online bestellen voor horeca, food en winkels. Vanaf +${euro(PRICES.webshopSetupFrom)} bovenop een website.`,
    url: `${SITE_URL}/webshop-laten-maken`,
  },
});

const faq: FaqItem[] = [
  {
    q: "Wat kost een webshop bij Webamo?",
    a: `Een webshop komt bovenop je website: vanaf +${euro(PRICES.webshopSetupFrom)} setup en + ${euro(PRICES.webshopMonthly)}/m onderhoud. Website + webshop samen vanaf ${euro(PRICES.websitePlusWebshopFrom)} excl. btw (BASIS + webshop).`,
  },
  {
    q: "Kan de webshop gekoppeld worden aan mijn kassa?",
    a: "Dat kan, afhankelijk van je kassasysteem, op aanvraag. Voor Smart-ijs koppelden we de webshop met Qguard. Kassakoppeling is nooit standaard inbegrepen.",
  },
  {
    q: "Kunnen klanten online betalen of bij afhaling betalen?",
    a: "Ja. Online betalen via Mollie of Stripe, of betalen bij afhaling. Bevestigingsmails gaan naar klant en zaak.",
  },
  {
    q: "Wat zit er in het beheerpaneel?",
    a: "Je beheert producten, prijzen, bestellingen en (waar van toepassing) afhaalmomenten zelf. Zo houd je je aanbod up-to-date zonder telkens een developer nodig te hebben.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Webshop laten maken",
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: { "@type": "AdministrativeArea", name: "West-Vlaanderen" },
  url: `${SITE_URL}/webshop-laten-maken`,
  offers: {
    "@type": "Offer",
    price: String(PRICES.webshopSetupFrom),
    priceCurrency: "EUR",
    description: "Webshop als uitbreiding bovenop een website, vanafprijs setup",
  },
};

export default function WebshopLatenMakenPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <section className="max-w-[1120px] mx-auto px-5 pt-16 pb-12 md:pt-24">
        <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#2563EB] mb-4">
          Webshop · Brugge &amp; West-Vlaanderen
        </div>
        <h1 className="font-bold text-[40px] md:text-[52px] tracking-[-0.03em] leading-[1.05] mb-5 max-w-[800px]">
          Webshop laten maken voor je lokale zaak
        </h1>
        <p className="text-[16px] text-[#6B7280] leading-[1.65] max-w-[620px] mb-4">
          Online bestellen, afhalen of leveren, ook als je zaak dicht is. Met
          een eigen beheerpaneel voor producten en bestellingen.
        </p>
        <p className="text-[15px] text-[#6B7280] leading-[1.65] max-w-[620px] mb-8">
          Koppeling met je kassa is mogelijk, op aanvraag. Nooit standaard
          inbegrepen.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button href="/contact" variant="primary" size="lg">
            Gratis gesprek plannen
          </Button>
          <Button href="/tarieven" variant="outline" size="lg">
            Bekijk tarieven
          </Button>
        </div>
      </section>

      <section className="bg-[#F5F5F5]">
        <div className="max-w-[1120px] mx-auto px-5 py-16 md:py-20">
          <h2 className="font-bold text-[28px] md:text-[34px] tracking-[-0.025em] leading-[1.15] mb-8 max-w-[560px]">
            Wat je webshop doet
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-[900px]">
            {[
              "Tot 50 producten",
              "Online betalen (Mollie/Stripe) of betalen bij afhaling",
              "Bevestigingsmail naar klant en zaak",
              "Eigen beheerpaneel voor producten en bestellingen",
              "Afhaalmomenten en limieten: op aanvraag",
              "Kassakoppeling: op aanvraag",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 bg-white border border-[#E5E7EB] rounded-[12px] p-5">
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
                <span className="text-[14px] text-[#374151] leading-[1.5]">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="max-w-[1120px] mx-auto px-5 py-16 md:py-20">
        <h2 className="font-bold text-[28px] md:text-[34px] tracking-[-0.025em] leading-[1.15] mb-4">
          Voorbeeld: Smart-ijs
        </h2>
        <p className="text-[15px] text-[#6B7280] leading-[1.65] max-w-[640px] mb-6">
          Voor Smart-ijs in Wingene bouwden we website, webshop, CRM,
          Dish voor bistroreservaties, menukaarten die ze zelf beheren, en
          een kassakoppeling met Qguard. Dat is een totaalproject; jouw
          webshop start eenvoudiger en groeit mee.
        </p>
        <Link
          href="/cases/smart-ijs"
          className="text-[14px] font-medium text-[#2563EB] hover:underline"
        >
          Bekijk de case Smart-ijs
        </Link>
        <p className="mt-8 text-[15px] font-medium text-[#0A0A0A]">
          Prijs: vanaf +{euro(PRICES.webshopSetupFrom)} bovenop een website
          (excl. btw)
        </p>
      </section>

      <FAQSection items={faq} />
      <CTASection
        title={
          <>
            Klaar om online
            <br />
            te verkopen?
          </>
        }
        body="Plan een gratis gesprek. We bekijken je producten, afhaalflow en of een kassakoppeling zinvol is."
      />
    </>
  );
}
