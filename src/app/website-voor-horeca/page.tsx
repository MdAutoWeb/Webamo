import type { Metadata } from "next";
import Link from "next/link";
import Button from "@/components/ui/Button";
import CTASection from "@/components/sections/CTASection";
import { withSocialMetadata } from "@/lib/site-metadata";
import { sectorExtras } from "@/lib/data";
import { euro, PRICES } from "@/lib/pricing";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = withSocialMetadata({
  title: {
    absolute: "Website voor horeca en food | Webamo West-Vlaanderen",
  },
  description: `Website voor horeca en food in West-Vlaanderen: menukaart, openingsuren, reservaties, online bestellen. Vanaf ${euro(PRICES.basisSetup)} excl. btw. Kassakoppeling op aanvraag.`,
  alternates: { canonical: `${SITE_URL}/website-voor-horeca` },
  openGraph: {
    title: "Website voor horeca en food | Webamo West-Vlaanderen",
    description:
      "Menukaart, reservaties, online bestellen en Google Maps voor ijssalons, bakkers, traiteurs en brasseries.",
    url: `${SITE_URL}/website-voor-horeca`,
  },
});

const horecaExtras = sectorExtras.find((c) => c.id === "horeca");

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Website voor horeca en food",
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: { "@type": "AdministrativeArea", name: "West-Vlaanderen" },
  url: `${SITE_URL}/website-voor-horeca`,
};

export default function WebsiteVoorHorecaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      <section className="max-w-[1120px] mx-auto px-5 pt-16 pb-12 md:pt-24">
        <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#2563EB] mb-4">
          Webdesign · Horeca &amp; food
        </div>
        <h1 className="font-bold text-[40px] md:text-[52px] tracking-[-0.03em] leading-[1.05] mb-5 max-w-[800px]">
          Website voor horeca en food
        </h1>
        <p className="text-[16px] text-[#6B7280] leading-[1.65] max-w-[620px] mb-4">
          Voor ijssalons, bakkers, traiteurs, slagers, brasseries en tearooms in
          West-Vlaanderen: gevonden worden in Google, een duidelijke menukaart,
          reservaties en online bestellen.
        </p>
        <p className="text-[15px] text-[#6B7280] leading-[1.65] max-w-[620px] mb-8">
          Website vanaf {euro(PRICES.basisSetup)} excl. btw. Webshop en
          kassakoppeling als uitbreiding. Kassa altijd op aanvraag.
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
            Wat er op je site moet staan
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              "Menukaart die je zelf aanpast",
              "Openingsuren en locatie",
              "Reservaties via je bestaande systeem (Resengo, Zenchef, TheFork, …), ingebouwd in je site",
              "Online bestellen en afhalen (webshop)",
              "Zichtbaar in Google Maps",
              "Reviews tonen waar relevant",
            ].map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 bg-white border border-[#E5E7EB] rounded-[12px] p-5"
              >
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

      {horecaExtras && (
        <section className="max-w-[1120px] mx-auto px-5 py-16 md:py-20">
          <h2 className="font-bold text-[28px] md:text-[34px] tracking-[-0.025em] leading-[1.15] mb-6">
            Extra&apos;s voor horeca &amp; food
          </h2>
          <ul className="space-y-3 max-w-[640px]">
            {horecaExtras.items.map((item) => (
              <li key={item} className="flex items-start gap-3">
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
                <span className="text-[15px] text-[#374151] leading-[1.55]">{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-[14px] text-[#6B7280]">
            Meer detail op{" "}
            <Link href="/tarieven" className="text-[#2563EB] hover:underline">
              /tarieven
            </Link>
            . Of bekijk{" "}
            <Link href="/webshop-laten-maken" className="text-[#2563EB] hover:underline">
              webshop laten maken
            </Link>
            .
          </p>
        </section>
      )}

      <section className="bg-[#0A0A0A] text-white">
        <div className="max-w-[1120px] mx-auto px-5 py-16 md:py-20">
          <h2 className="font-bold text-[28px] md:text-[34px] tracking-[-0.025em] leading-[1.15] mb-4">
            Voorbeeld: Smart-ijs
          </h2>
          <p className="text-[15px] text-white/55 leading-[1.65] max-w-[640px] mb-6">
            Totaalproject op maat: website, webshop, CRM, Dish voor
            bistroreservaties, menukaarten en Qguard-kassakoppeling voor een
            ijssalon in Wingene.
          </p>
          <Link
            href="/cases/smart-ijs"
            className="text-[14px] font-medium text-[#2563EB] hover:underline"
          >
            Bekijk de case Smart-ijs
          </Link>
        </div>
      </section>

      <section className="max-w-[720px] mx-auto px-5 py-10">
        <p className="text-[14px] text-[#6B7280] leading-[1.65]">
          Zoek je breder naar een{" "}
          <Link
            href="/webdesign-brugge"
            className="font-medium text-[#2563EB] hover:underline"
          >
            website laten maken in Brugge
          </Link>
          ? Bekijk wat we voor lokale zaken in Brugge en de regio doen.
        </p>
      </section>

      <CTASection
        title={
          <>
            Klaar voor meer
            <br />
            gasten en bestellingen?
          </>
        }
        body="Plan een gratis gesprek. We bekijken menukaart, reservaties en of online bestellen past."
      />
    </>
  );
}
