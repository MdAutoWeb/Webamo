import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import CTASection from "@/components/sections/CTASection";
import FAQSection from "@/components/sections/FAQSection";
import { cases, type FaqItem } from "@/lib/data";
import { euro, PRICES } from "@/lib/pricing";
import { SITE_URL } from "@/lib/site";
import { withSocialMetadata } from "@/lib/site-metadata";

const metaDescription =
  "Website laten maken in Brugge? Webamo bouwt snelle websites en webshops voor lokale zaken, met lokale SEO. Vanaf €695 excl. btw, live in 1 tot 2 weken.";

export const metadata: Metadata = withSocialMetadata({
  title: {
    absolute: "Website laten maken Brugge | Vanaf €695 | Webamo",
  },
  description: metaDescription,
  alternates: { canonical: `${SITE_URL}/webdesign-brugge` },
  openGraph: {
    title: "Website laten maken Brugge | Webamo",
    description: metaDescription,
    url: `${SITE_URL}/webdesign-brugge`,
  },
});

const faq: FaqItem[] = [
  {
    q: "Wat kost een website laten maken in Brugge?",
    a: `Een website start vanaf ${euro(PRICES.basisSetup)} excl. btw (BASIS) plus ${euro(PRICES.basisMonthly)} per maand voor domein, hosting en onderhoud. STARTER kost ${euro(PRICES.starterSetup)} + ${euro(PRICES.starterMonthly)} per maand, GROEI ${euro(PRICES.groeiSetup)} + ${euro(PRICES.groeiMonthly)} per maand. Een webshop komt bovenop je website, vanaf +${euro(PRICES.webshopSetupFrom)}. Alle prijzen zijn excl. btw.`,
  },
  {
    q: "Hoe snel kan mijn website online staan?",
    a: "Meestal binnen één tot twee weken na het startgesprek, als we je foto's en eventuele teksten op tijd krijgen.",
  },
  {
    q: "Werken jullie ook voor zaken buiten Brugge?",
    a: "Ja. Webamo zit in Oostkamp en werkt voor lokale zaken in Brugge, Oostkamp, Zedelgem, Torhout, Wingene en de rest van West-Vlaanderen. Alles kan telefonisch of online.",
  },
  {
    q: "Helpen jullie ook met gevonden worden op Google in Brugge?",
    a: "Ja. Elke site krijgt een SEO-basis: goede titels en beschrijvingen, snelle laadtijd en een structuur die Google begrijpt. In STARTER zit volledige lokale SEO, met eigen pagina's voor je diensten en belangrijkste gemeentes, en zetten we je Google-bedrijfsprofiel op.",
  },
  {
    q: "Moet ik zelf teksten schrijven?",
    a: "Nee, dat hoeft niet. In een kort gesprek vertel je wat je doet, voor wie en waar je actief bent. Wij schrijven de teksten. Jij levert vooral foto's van je zaak, producten of realisaties.",
  },
  {
    q: "Kan ik later een webshop of automatisatie toevoegen?",
    a: "Ja. Je kunt later een webshop toevoegen of automatisaties zoals automatische bevestigingen, opvolging van aanvragen en review-verzoeken. We bouwen verder op wat er al staat.",
  },
  {
    q: "Hoe vraag ik een offerte aan?",
    a: "Laat je gegevens achter via de contactpagina, bel of stuur een WhatsApp naar +32 493 527 360, of mail naar info@webamo.be. We plannen een kort gesprek en bezorgen je daarna een duidelijke offerte.",
  },
];

const gets = [
  "Een website op maat, in jouw stijl en geen standaardtemplate",
  "Mobiel-first en snel ladend, ook op een gsm met trage verbinding",
  "Lokale SEO voor Brugge en de regio: titels, teksten en structuur die Google begrijpt",
  "Contactformulier, belknop en WhatsApp, zodat klanten je meteen bereiken",
  "Domein, hosting en onderhoud inbegrepen",
  "Optioneel een webshop of automatische opvolging van aanvragen",
];

const steps = [
  {
    num: "01",
    title: "Kort gesprek",
    body: "Je vertelt telefonisch of online wat je doet, voor wie en wat je website moet opleveren. Daarna krijg je een duidelijke prijs.",
  },
  {
    num: "02",
    title: "Bouwen en teksten",
    body: "Wij bouwen je website en schrijven de teksten. Jij levert vooral foto's van je zaak, producten of realisaties.",
  },
  {
    num: "03",
    title: "Live in 1 tot 2 weken",
    body: "We zetten je site online, koppelen je domein en zorgen dat Google je pagina's kan vinden. Daarna blijven we je site onderhouden.",
  },
];

const featuredSlugs = ["smart-ijs", "luxapaint", "dakralux"] as const;

const featuredCopy: Record<
  (typeof featuredSlugs)[number],
  { place: string; body: string }
> = {
  "smart-ijs": {
    place: "Wingene",
    body: "Voor Smart-ijs, een ijssalon, bistro en cateringzaak in Wingene, bouwden we een website met webshop. Klanten bestellen online en kiezen een afhaalmoment. Bestellingen komen binnen via een eigen beheerpaneel en zijn gekoppeld aan het kassasysteem.",
  },
  luxapaint: {
    place: "Oostkamp",
    body: "Voor Luxapaint, een schilderszaak in Oostkamp, maakten we een basiswebsite met duidelijke diensten en werkwijze, contact via WhatsApp en een offerteknop, en lokale SEO voor Oostkamp en omstreken.",
  },
  dakralux: {
    place: "West-Vlaanderen",
    body: "Dakralux, een dakdekkersbedrijf uit West-Vlaanderen, had nog geen sterke online aanwezigheid. We bouwden een conversiegerichte website, optimaliseerden hun Google-bedrijfsprofiel en koppelden een CRM dat elke aanvraag automatisch opvolgt.",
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
  name: "Website laten maken Brugge",
  description:
    "Website laten maken in Brugge? Webamo bouwt snelle websites en webshops voor lokale zaken in Brugge en de regio, vanaf €695 excl. btw.",
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: { "@type": "City", name: "Brugge" },
  url: `${SITE_URL}/webdesign-brugge`,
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
      name: "Website laten maken Brugge",
      item: `${SITE_URL}/webdesign-brugge`,
    },
  ],
};

export default function WebdesignBruggePage() {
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

      {/* Hero */}
      <section className="max-w-[1120px] mx-auto px-5 pt-16 pb-12 md:pt-24">
        <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#2563EB] mb-4">
          Webdesign · Brugge en regio
        </div>
        <h1 className="font-bold text-[40px] md:text-[52px] tracking-[-0.03em] leading-[1.05] mb-5 max-w-[700px]">
          Website laten maken in Brugge
        </h1>
        <p className="text-[16px] text-[#6B7280] leading-[1.65] max-w-[640px] mb-4">
          Wil je een website laten maken in Brugge? Webamo bouwt snelle, mobiele
          websites en webshops voor lokale zaken in Brugge en de regio: horeca,
          food, winkels en vakmannen. Je site is gebouwd om gevonden te worden
          op Google en om bezoekers te laten bellen, reserveren, bestellen of
          een offerte aanvragen.
        </p>
        <p className="text-[15px] text-[#6B7280] leading-[1.65] max-w-[640px] mb-8">
          Webamo zit in Oostkamp, vlak bij Brugge. Je krijgt duidelijke prijzen
          vanaf {euro(PRICES.basisSetup)} excl. btw, en je website staat meestal
          binnen 1 tot 2 weken online. Hosting, domein en onderhoud zitten in
          het pakket.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button href="/contact" variant="primary" size="lg">
            Gratis gesprek plannen
          </Button>
          <Button href="/cases" variant="outline" size="lg">
            Bekijk cases
          </Button>
        </div>
      </section>

      {/* Wat je krijgt + Voor wie */}
      <section className="max-w-[1120px] mx-auto px-5 py-16 md:py-20 grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h2 className="font-bold text-[24px] tracking-[-0.02em] mb-4">
            Wat je krijgt
          </h2>
          <ul className="space-y-3 text-[15px] text-[#374151]">
            {gets.map((item) => (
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
        <div>
          <h2 className="font-bold text-[24px] tracking-[-0.02em] mb-4">
            Voor wie is een website van Webamo?
          </h2>
          <p className="text-[15px] text-[#6B7280] leading-[1.65] mb-4">
            Voor lokale zaken in Brugge en West-Vlaanderen die online meer
            klanten willen: restaurants, cafés, bakkers, traiteurs en andere
            horeca en food, winkels zoals bloemisten, wijnhandels en
            kledingwinkels, en vakmannen zoals schilders, dakwerkers en
            schrijnwerkers. Of je nu je eerste website laat maken of een
            verouderde site wilt vervangen: we bouwen iets dat past bij je zaak
            en bij de mensen die je zoeken.
          </p>
          <Link
            href="/tarieven"
            className="text-[14px] font-medium text-[#2563EB] hover:underline"
          >
            Bekijk tarieven →
          </Link>
          {" · "}
          <Link
            href="/cases"
            className="text-[14px] font-medium text-[#2563EB] hover:underline"
          >
            Cases →
          </Link>
        </div>
      </section>

      {/* Cases regio */}
      <section className="max-w-[1120px] mx-auto px-5 py-16 md:py-20">
        <h2 className="font-bold text-[28px] md:text-[34px] tracking-[-0.025em] leading-[1.15] mb-4">
          Websites die we bouwden in de regio
        </h2>
        <p className="text-[15px] text-[#6B7280] leading-[1.65] max-w-[640px] mb-10">
          Liever eerst zien wat we maken? Dit zijn drie echte projecten van
          Webamo uit de regio.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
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
                  <div className="text-[11px] text-[#9CA3AF] mb-1">
                    {c.place}
                  </div>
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
        <p className="text-[14px] text-[#6B7280]">
          Alle projecten bekijk je op onze{" "}
          <Link
            href="/cases"
            className="font-medium text-[#2563EB] hover:underline"
          >
            cases-pagina
          </Link>
          .
        </p>
      </section>

      {/* Waarom lokaal */}
      <section className="bg-[#F5F5F5] border-y border-[#E5E7EB]">
        <div className="max-w-[720px] mx-auto px-5 py-14 md:py-16">
          <h2 className="font-bold text-[24px] tracking-[-0.02em] mb-4 text-[#0A0A0A]">
            Waarom een lokale webdesigner in Brugge?
          </h2>
          <p className="text-[15px] text-[#6B7280] leading-[1.7]">
            Wie in Brugge een zaak runt, wil een partner die de regio kent en
            duidelijk communiceert. Bij Webamo werk je rechtstreeks met de
            persoon die je website bouwt. Je krijgt vooraf een duidelijke prijs,
            geen verrassingen achteraf en een site die snel live staat. Alles
            verloopt telefonisch, online of via mail en WhatsApp, dus je hoeft
            er geen tijd voor vrij te maken in je zaak. Na de livegang helpen we
            je verder groeien, bijvoorbeeld met een webshop, extra pagina&apos;s
            voor je diensten of automatische opvolging van aanvragen.
          </p>
        </div>
      </section>

      {/* Stappen */}
      <section className="bg-[#0A0A0A]">
        <div className="max-w-[1120px] mx-auto px-5 py-16 md:py-24">
          <div className="text-center mb-12">
            <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-white/30 mb-3">
              Werkwijze
            </div>
            <h2 className="font-bold text-[32px] md:text-[40px] tracking-[-0.025em] leading-[1.1] text-white">
              Van eerste gesprek tot live website
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {steps.map(({ num, title, body }) => (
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

      {/* Prijs */}
      <section className="max-w-[720px] mx-auto px-5 py-16 md:py-20">
        <h2 className="font-bold text-[24px] md:text-[28px] tracking-[-0.02em] mb-4">
          Wat kost een website laten maken in Brugge?
        </h2>
        <p className="text-[15px] text-[#6B7280] leading-[1.7] mb-6">
          Een website bij Webamo start vanaf {euro(PRICES.basisSetup)} excl. btw
          (pakket BASIS), plus een vast maandbedrag voor domein, hosting en
          onderhoud. Wil je sterker gevonden worden in je regio, dan is er
          STARTER. Voor automatische opvolging en reviews is er GROEI. Een
          webshop komt bovenop je website, vanaf +{euro(PRICES.webshopSetupFrom)}
          .
        </p>
        <p className="text-[14px] text-[#6B7280]">
          <Link
            href="/tarieven"
            className="font-medium text-[#2563EB] hover:underline"
          >
            Bekijk alle tarieven →
          </Link>
          {" · "}
          <Link
            href="/offerte-website"
            className="font-medium text-[#2563EB] hover:underline"
          >
            offerte voor je website aanvragen →
          </Link>
        </p>
      </section>

      {/* Regio */}
      <section className="bg-[#F5F5F5] border-y border-[#E5E7EB]">
        <div className="max-w-[720px] mx-auto px-5 py-14 md:py-16">
          <h2 className="font-bold text-[24px] tracking-[-0.02em] mb-4 text-[#0A0A0A]">
            Ook actief in de regio rond Brugge
          </h2>
          <p className="text-[15px] text-[#6B7280] leading-[1.7] mb-5">
            Naast Brugge werken we voor zaken in Oostkamp, Zedelgem, Torhout,
            Wingene en de rest van West-Vlaanderen.
          </p>
          <ul className="flex flex-wrap gap-x-4 gap-y-2 text-[14px] font-medium">
            <li>
              <Link
                href="/website-laten-maken-oostkamp"
                className="text-[#2563EB] hover:underline"
              >
                Website laten maken Oostkamp
              </Link>
            </li>
            <li>
              <Link
                href="/website-laten-maken-zedelgem"
                className="text-[#2563EB] hover:underline"
              >
                Website laten maken Zedelgem
              </Link>
            </li>
            <li>
              <Link
                href="/website-laten-maken-torhout"
                className="text-[#2563EB] hover:underline"
              >
                Website laten maken Torhout
              </Link>
            </li>
            <li>
              <Link
                href="/website-laten-maken-wingene"
                className="text-[#2563EB] hover:underline"
              >
                Website laten maken Wingene
              </Link>
            </li>
            <li>
              <Link
                href="/webshop-laten-maken"
                className="text-[#2563EB] hover:underline"
              >
                Webshop laten maken
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <FAQSection items={faq} />

      <CTASection
        title="Wil je een website laten maken in Brugge?"
        body="Plan een kort, gratis gesprek. We bekijken wat je zaak nodig heeft en je krijgt een duidelijke prijs. Bellen of WhatsAppen kan ook."
      />
    </>
  );
}
