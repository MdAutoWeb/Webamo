import type { Metadata } from "next";
import Link from "next/link";
import CaseCard from "@/components/ui/CaseCard";
import Button from "@/components/ui/Button";
import CTASection from "@/components/sections/CTASection";
import FAQSection from "@/components/sections/FAQSection";
import { buildSeoMetadata } from "@/components/seo/SeoLandingPage";
import {
  cases,
  faqWatKostWebsite,
  sectorExtras,
  vakmanCaseSlugs,
} from "@/lib/data";
import { getSeoPage } from "@/lib/seo-landing-pages";
import { SITE_URL } from "@/lib/site";

const config = getSeoPage("website-voor-vakmannen");

/** Title/meta blijven zoals SEO-config (URL + title behouden). */
export const metadata: Metadata = buildSeoMetadata(config);

const vakmanCases = vakmanCaseSlugs
  .map((slug) => cases.find((c) => c.slug === slug))
  .filter(Boolean);

const vakmanExtras = sectorExtras.find((c) => c.id === "vakmannen");

const pillars = [
  {
    title: "Website die offertes oplevert",
    body: "Duidelijke diensten, realisaties en een sterke call-to-action. Mobiel-first, zodat klanten vanaf de parking of de zetel contact opnemen.",
  },
  {
    title: "Offerteformulier met foto's",
    body: "Klanten uploaden foto's van de situatie. Jij krijgt meteen context, zonder heen-en-weer WhatsApp-stromen.",
  },
  {
    title: "Aanvragen automatisch in je CRM",
    body: "Elke aanvraag landt netjes in je overzicht, met bevestiging naar de klant. Minder manueel overtypen, minder verloren leads.",
  },
];

const faq = [
  {
    q: "Voor welke vakmannen is dit?",
    a: "Schilders, dakwerkers, schrijnwerkers en verwante ambachten in West-Vlaanderen. De focus ligt op offertes en lokale vindbaarheid.",
  },
  {
    q: "Kunnen klanten foto's meesturen bij een offerte?",
    a: "Ja. Het formulier laat toe om foto's te uploaden, zodat jij meteen ziet waar het over gaat.",
  },
  {
    q: "Moet ik een CRM hebben?",
    a: "Niet per se. We kunnen een licht CRM-overzicht opzetten (bijv. Airtable) of koppelen met wat je al gebruikt.",
  },
  faqWatKostWebsite,
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Website voor vakmannen",
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: { "@type": "AdministrativeArea", name: "West-Vlaanderen" },
  url: `${SITE_URL}/website-voor-vakmannen`,
};

export default function VakmannenPage() {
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
          Webdesign · Vakmannen
        </div>
        <h1 className="font-bold text-[40px] md:text-[52px] tracking-[-0.03em] leading-[1.05] mb-5 max-w-[800px]">
          Website voor vakmannen
        </h1>
        <p className="text-[16px] text-[#6B7280] leading-[1.65] max-w-[620px] mb-4">
          Voor schilders, dakwerkers en schrijnwerkers in West-Vlaanderen: een
          site die gevonden wordt, een offerteformulier met foto&apos;s, en
          aanvragen die automatisch in je CRM belanden.
        </p>
        <p className="text-[15px] text-[#6B7280] leading-[1.65] max-w-[620px] mb-8">
          Jij op de werf. Wij zorgen dat leads niet verdwijnen in je mailbox.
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
          <h2 className="font-bold text-[28px] md:text-[34px] tracking-[-0.025em] leading-[1.15] mb-10 max-w-[520px]">
            Wat je concreet krijgt
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
            {pillars.map((p) => (
              <div
                key={p.title}
                className="rounded-[16px] border border-[#E5E7EB] bg-white p-7"
              >
                <h3 className="font-semibold text-[17px] tracking-[-0.01em] mb-3">
                  {p.title}
                </h3>
                <p className="text-[14px] text-[#6B7280] leading-[1.65]">{p.body}</p>
              </div>
            ))}
          </div>

          {vakmanExtras && (
            <div className="rounded-[16px] border border-[#E5E7EB] bg-white p-7 max-w-[640px]">
              <h3 className="font-semibold text-[17px] mb-4">
                Extra&apos;s voor vakmannen
              </h3>
              <ul className="space-y-[10px]">
                {vakmanExtras.items.map((item) => (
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
          )}
        </div>
      </section>

      <section className="max-w-[1120px] mx-auto px-5 py-16 md:py-24">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div>
            <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#9CA3AF] mb-3">
              Cases
            </div>
            <h2 className="font-bold text-[28px] md:text-[34px] tracking-[-0.025em] leading-[1.15]">
              Vakmannen die we al hielpen
            </h2>
          </div>
          <Link
            href="/cases"
            className="text-[14px] font-medium text-[#2563EB] hover:underline"
          >
            Alle cases
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {vakmanCases.map((c) => c && <CaseCard key={c.slug} c={c} />)}
        </div>
      </section>

      <FAQSection items={faq} />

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
            offerte-aanvragen?
          </>
        }
        body="Plan een gratis gesprek. We bekijken je diensten, regio en wat je site moet opleveren."
      />
    </>
  );
}
