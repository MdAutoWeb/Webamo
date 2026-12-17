import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import CTASection from "@/components/sections/CTASection";
import FAQSection from "@/components/sections/FAQSection";
import PricingGrid from "@/components/ui/PricingGrid";
import { cases, type FaqItem, websitePlans, webshopAddon } from "@/lib/data";
import { euro, PRICES } from "@/lib/pricing";
import { SITE_URL } from "@/lib/site";
import { withSocialMetadata } from "@/lib/site-metadata";

const metaDescription =
  "Offerte voor je website of webshop aanvragen? Bekijk onze vaste pakketten vanaf €695 excl. btw en vraag gratis een offerte op maat aan bij Webamo.";

export const metadata: Metadata = withSocialMetadata({
  title: {
    absolute: "Offerte website aanvragen | Vanaf €695 | Webamo",
  },
  description: metaDescription,
  alternates: { canonical: `${SITE_URL}/offerte-website` },
  openGraph: {
    title: "Offerte website aanvragen | Webamo",
    description: metaDescription,
    url: `${SITE_URL}/offerte-website`,
  },
});

const faq: FaqItem[] = [
  {
    q: "Is een offerte voor een website gratis?",
    a: "Ja. Een offerte aanvragen is gratis en vrijblijvend.",
  },
  {
    q: "Wat kost een website bij Webamo?",
    a: `Een website start vanaf ${euro(PRICES.basisSetup)} excl. btw (BASIS) plus ${euro(PRICES.basisMonthly)} per maand voor domein, hosting en onderhoud. STARTER kost ${euro(PRICES.starterSetup)} + ${euro(PRICES.starterMonthly)} per maand en GROEI ${euro(PRICES.groeiSetup)} + ${euro(PRICES.groeiMonthly)} per maand. Een webshop komt bovenop je website, vanaf +${euro(PRICES.webshopSetupFrom)}.`,
  },
  {
    q: "Wat moet ik vermelden als ik een offerte aanvraag?",
    a: "Vertel kort wat je zaak doet, of je een website of webshop wilt, of je al een website hebt en wat klanten op je site moeten kunnen doen, zoals bellen, reserveren, bestellen of een offerte aanvragen. De rest bespreken we in een kort gesprek.",
  },
  {
    q: "Kan ik een offerte krijgen voor een webshop?",
    a: `Ja. Een webshop komt bovenop een websitepakket, vanaf +${euro(PRICES.webshopSetupFrom)} setup en +${euro(PRICES.webshopMonthly)} per maand. Uitbreidingen zoals een koppeling met je kassa zijn op aanvraag en zetten we apart in je offerte.`,
  },
  {
    q: "Hoe snel staat mijn website online?",
    a: "Een website staat meestal binnen 1 tot 2 weken online, zodra we je foto's en eventuele teksten hebben. Een webshop of koppelingen duren langer; dat spreken we vooraf af.",
  },
  {
    q: "Zijn de prijzen inclusief btw?",
    a: "Nee. Alle prijzen zijn excl. 21% btw.",
  },
  {
    q: "Kan ik stoppen met het maandelijkse onderhoud?",
    a: "Na een minimumperiode van 12 maanden kun je maandelijks opzeggen met 1 maand opzegtermijn. We regelen dan de overdracht van je domein en site.",
  },
];

const offerteInhoud = [
  "Welk pakket of welke oplossing we voorstellen, en waarom",
  "Welke pagina's en functies erin zitten, zoals een contactformulier, webshop of koppelingen",
  "De eenmalige prijs en het maandbedrag voor domein, hosting en onderhoud, apart vermeld",
  "Wat wij van jou nodig hebben, zoals foto's van je zaak, producten of realisaties",
  "De planning: een website staat meestal binnen 1 tot 2 weken online",
];

const aanvraagSteps = [
  {
    num: "01",
    title: "Vertel kort wat je nodig hebt",
    body: "Via het contactformulier, telefonisch, via WhatsApp of per mail. Een paar zinnen volstaan: wat doet je zaak en wil je een website, een webshop of allebei?",
  },
  {
    num: "02",
    title: "Kort gesprek",
    body: "We bellen je of spreken online af. Je legt uit wat je wilt bereiken en wij stellen vragen over je aanbod, je klanten en je regio.",
  },
  {
    num: "03",
    title: "Je krijgt je offerte",
    body: "Je ontvangt een duidelijke offerte met pakket, inhoud en prijs. Je beslist zelf of je ermee doorgaat.",
  },
];

const featuredSlugs = ["smart-ijs", "luxapaint", "dakralux"] as const;

const featuredCopy: Record<
  (typeof featuredSlugs)[number],
  { place: string; body: string }
> = {
  "smart-ijs": {
    place: "Wingene",
    body: "Website met webshop en afhaalmomenten, gekoppeld aan het kassasysteem, met een eigen beheerpaneel voor producten en bestellingen.",
  },
  luxapaint: {
    place: "Oostkamp",
    body: "Basiswebsite voor een schilderszaak, met duidelijke diensten, contact via WhatsApp en een offerteknop, en lokale SEO voor Oostkamp.",
  },
  dakralux: {
    place: "West-Vlaanderen",
    body: "Conversiegerichte website voor een dakdekker, met een geoptimaliseerd Google-bedrijfsprofiel en een CRM dat elke aanvraag automatisch opvolgt.",
  },
};

const featuredCases = featuredSlugs
  .map((slug) => {
    const c = cases.find((x) => x.slug === slug);
    if (!c) return null;
    return { ...c, ...featuredCopy[slug] };
  })
  .filter(Boolean);

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Offerte website aanvragen",
  serviceType: "Website laten maken",
  description:
    "Gratis en vrijblijvende offerte voor een website of webshop bij Webamo. Vaste pakketten vanaf €695 excl. btw.",
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: ["Brugge", "Oostkamp", "West-Vlaanderen"],
  url: `${SITE_URL}/offerte-website`,
  offers: {
    "@type": "Offer",
    price: "695",
    priceCurrency: "EUR",
    description: "Website vanaf €695 excl. btw (BASIS)",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: `${SITE_URL}/`,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Offerte website",
      item: `${SITE_URL}/offerte-website`,
    },
  ],
};

export default function OfferteWebsitePage() {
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="max-w-[1120px] mx-auto px-5 pt-16 pb-12 md:pt-24">
        <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#2563EB] mb-4">
          Offerte · Website &amp; webshop
        </div>
        <h1 className="font-bold text-[40px] md:text-[52px] tracking-[-0.03em] leading-[1.05] mb-5 max-w-[700px]">
          Offerte website aanvragen
        </h1>
        <p className="text-[16px] text-[#6B7280] leading-[1.65] max-w-[640px] mb-4">
          Wil je een offerte voor een nieuwe website of webshop? Bij Webamo zie
          je vooraf wat het kost. We werken met vaste pakketten vanaf{" "}
          {euro(PRICES.basisSetup)} excl. btw, zodat je meteen weet waar je aan
          toe bent. Wil je iets op maat, zoals een webshop met extra
          koppelingen? Dan krijg je een offerte op maat.
        </p>
        <p className="text-[15px] text-[#6B7280] leading-[1.65] max-w-[640px] mb-8">
          Een offerte aanvragen is gratis en vrijblijvend. We plannen een kort
          gesprek, telefonisch of online, en bezorgen je daarna een duidelijke
          offerte met wat erin zit en wat het kost.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button href="/contact" variant="primary" size="lg">
            Vraag je offerte aan
          </Button>
          <Button href="/tarieven" variant="outline" size="lg">
            Bekijk tarieven
          </Button>
        </div>
      </section>

      <section className="max-w-[1120px] mx-auto px-5 pb-12 md:pb-16">
        <h2 className="font-bold text-[28px] md:text-[34px] tracking-[-0.025em] leading-[1.15] mb-4 max-w-[640px]">
          Wat kost een website? Onze vaste pakketten
        </h2>
        <p className="text-[15px] text-[#6B7280] leading-[1.65] max-w-[640px] mb-10">
          Voor de meeste websites heb je geen ingewikkelde offerte nodig: je
          kiest een pakket met een vaste prijs.
        </p>
        <PricingGrid plans={websitePlans} />
      </section>

      <section className="max-w-[1120px] mx-auto px-5 pb-12 md:pb-16">
        <div className="rounded-[20px] border border-[#E5E7EB] bg-white p-7 md:p-10">
          <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#9CA3AF] mb-3">
            Uitbreiding
          </div>
          <h3 className="font-bold text-[22px] md:text-[26px] tracking-[-0.02em] leading-[1.2] mb-2">
            {webshopAddon.title}
          </h3>
          <p className="text-[18px] font-semibold text-[#0A0A0A] mb-1">
            {webshopAddon.setupLabel}
          </p>
          <p className="text-[14px] text-[#6B7280] mb-4">
            {webshopAddon.monthlyLabel}
          </p>
          <p className="text-[14px] text-[#6B7280] leading-[1.65] mb-5 max-w-[640px]">
            Tot 50 producten, online betalen of betalen bij afhaling, en een
            eigen beheerpaneel. Alle prijzen zijn excl. 21% btw. Het maandbedrag
            dekt domein, hosting en onderhoud.
          </p>
          <Link
            href="/tarieven"
            className="text-[14px] font-medium text-[#2563EB] hover:underline"
          >
            Alle details op de tarievenpagina →
          </Link>
        </div>
      </section>

      <section className="bg-[#F5F5F5] border-y border-[#E5E7EB]">
        <div className="max-w-[720px] mx-auto px-5 py-14 md:py-16">
          <h2 className="font-bold text-[24px] tracking-[-0.02em] mb-5 text-[#0A0A0A]">
            Wat staat er in je offerte?
          </h2>
          <ul className="space-y-3 text-[15px] text-[#374151]">
            {offerteInhoud.map((item) => (
              <li key={item} className="flex items-start gap-[9px]">
                <svg
                  className="w-[15px] h-[15px] mt-[3px] shrink-0 text-[#2563EB]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[#0A0A0A]">
        <div className="max-w-[1120px] mx-auto px-5 py-16 md:py-24">
          <div className="text-center mb-12">
            <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-white/30 mb-3">
              Werkwijze
            </div>
            <h2 className="font-bold text-[32px] md:text-[40px] tracking-[-0.025em] leading-[1.1] text-white">
              Zo vraag je een offerte aan
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {aanvraagSteps.map(({ num, title, body }) => (
              <div
                key={num}
                className="border border-white/10 rounded-[16px] p-7 h-full"
              >
                <div className="font-bold text-[40px] tracking-[-0.04em] text-[#2563EB] mb-5 leading-none">
                  {num}
                </div>
                <h3 className="font-semibold text-[18px] text-white tracking-[-0.01em] mb-2">
                  {title}
                </h3>
                <p className="text-[14px] text-white/50 leading-[1.6]">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-[720px] mx-auto px-5 py-16 md:py-20">
        <h2 className="font-bold text-[24px] md:text-[28px] tracking-[-0.02em] mb-4">
          Wat bepaalt de prijs van een website?
        </h2>
        <p className="text-[15px] text-[#6B7280] leading-[1.7]">
          De prijs hangt vooral af van wat je website moet doen. Een website met
          je aanbod, openingsuren en contactgegevens is iets anders dan een
          webshop met online betalen, of een site met automatische opvolging van
          aanvragen. Daarom werken we met pakketten: je ziet meteen welk pakket
          bij je past. Wil je extra&apos;s, zoals een koppeling met je kassa,
          dan bekijken we dat per aanvraag en zetten we het apart in je offerte.
        </p>
      </section>

      <section className="max-w-[1120px] mx-auto px-5 py-16 md:py-20">
        <h2 className="font-bold text-[28px] md:text-[34px] tracking-[-0.025em] leading-[1.15] mb-4">
          Voorbeelden van websites die we bouwden
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">
          {featuredCases.map((c) =>
            c ? (
              <article
                key={c.slug}
                className="flex flex-col rounded-[20px] overflow-hidden border border-[#E5E7EB] bg-[#FAF7F4]"
              >
                <Link
                  href={`/cases/${c.slug}`}
                  tabIndex={-1}
                  aria-hidden
                  className="relative block h-[180px] bg-[#EDE9E3] shrink-0"
                >
                  <Image
                    src={c.image}
                    alt={`Screenshot ${c.name}`}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 100vw, 360px"
                  />
                </Link>
                <div className="flex flex-1 flex-col px-5 py-5">
                  <div className="text-[11px] text-[#9CA3AF] mb-1">{c.place}</div>
                  <h3 className="font-bold text-[18px] tracking-[-0.02em] text-[#0A0A0A] mb-2">
                    {c.name}
                  </h3>
                  <p className="text-[13px] text-[#6B7280] leading-[1.6] mb-4 flex-1">
                    {c.body}
                  </p>
                  <div className="flex flex-wrap gap-x-4 gap-y-2 text-[13px] font-medium">
                    <Link
                      href={`/cases/${c.slug}`}
                      className="text-[#2563EB] hover:underline"
                    >
                      Bekijk de case
                    </Link>
                    <a
                      href={c.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#2563EB] hover:underline"
                    >
                      {c.url}
                    </a>
                  </div>
                </div>
              </article>
            ) : null,
          )}
        </div>
      </section>

      <section className="bg-[#F5F5F5] border-y border-[#E5E7EB]">
        <div className="max-w-[720px] mx-auto px-5 py-14 md:py-16">
          <h2 className="font-bold text-[24px] tracking-[-0.02em] mb-4 text-[#0A0A0A]">
            Offerte voor een website in Brugge of West-Vlaanderen?
          </h2>
          <p className="text-[15px] text-[#6B7280] leading-[1.7] mb-5">
            Webamo zit in Oostkamp, vlak bij Brugge, en werkt voor lokale zaken
            in Brugge, Oostkamp, Zedelgem, Torhout, Wingene en de rest van
            West-Vlaanderen: horeca, food, winkels en vakmannen.
          </p>
          <p className="text-[14px] text-[#6B7280]">
            <Link
              href="/webdesign-brugge"
              className="font-medium text-[#2563EB] hover:underline"
            >
              Website laten maken Brugge
            </Link>
            {" · "}
            <Link
              href="/webshop-laten-maken"
              className="font-medium text-[#2563EB] hover:underline"
            >
              Webshop laten maken
            </Link>
          </p>
        </div>
      </section>

      <FAQSection
        items={faq}
        title="Veelgestelde vragen over je website-offerte"
      />

      <CTASection
        title="Klaar om een offerte voor je website aan te vragen?"
        body="Laat je gegevens achter via de contactpagina, of bel of WhatsApp naar +32 493 527 360. We plannen een kort gesprek en bezorgen je een duidelijke offerte."
        primaryLabel="Vraag je offerte aan"
        primaryHref="/contact"
      />
    </>
  );
}
