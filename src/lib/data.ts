export type CaseVariant = "dark" | "warm";

import { images } from "@/lib/images";
import { euro, PRICES } from "@/lib/pricing";

export type SiteCase = {
  slug: string;
  name: string;
  url: string;
  href: string;
  image: string;
  /** Extra screenshots (homepage featured / detail). Mag [BEELD]-placeholders bevatten. */
  gallery?: string[];
  tags: string[];
  quote: string;
  description: string;
  results: string[];
  whatWeBuilt: string[];
  testimonialText?: string;
  testimonialAuthor?: string;
  testimonialRole?: string;
  variant: CaseVariant;
  /** true = nog niet live tonen als “af”; placeholders aanwezig */
  draft?: boolean;
};

export type Plan = {
  id: string;
  name: string;
  price: string;
  monthly?: string;
  sub: string;
  /** Korte ondertitel onder de pakketnaam */
  tagline?: string;
  badge?: string;
  features: string[];
  /** Max. 4 bullets voor homepage-prijzenblok */
  homeFeatures?: string[];
  cta: string;
  ctaHref: string;
  featured?: boolean;
  monthlySub?: string;
  footnote?: string;
  /** Maandbedrag (€) voor onderhoud. Jaarlijks = 11x (1 maand gratis). */
  monthlyAmount?: number;
  monthlyOptional?: boolean;
};

export type FaqItem = { q: string; a: string };

export type SectorExtraColumn = {
  id: string;
  title: string;
  items: string[];
};

/** Gedeeld op stadspagina's en webdesign-brugge */
export const faqMoetIkTekstenSchrijven: FaqItem = {
  q: "Moet ik zelf teksten schrijven?",
  a: "Nee, dat hoeft niet. In een kort gesprek vertel je wat je doet, voor wie je werkt en waar je actief bent. Wij schrijven de teksten en zetten ze helder op je site. Jij levert vooral foto's van realisaties. Wij zorgen dat alles overtuigend en makkelijk leesbaar is.",
};

export function faqWatKostWebsiteInCity(city: string): FaqItem {
  return {
    q: `Wat kost website laten maken in ${city}?`,
    a: `Een website start vanaf ${euro(PRICES.basisSetup)} eenmalig (BASIS) plus ${euro(PRICES.basisMonthly)}/m onderhoud. STARTER is ${euro(PRICES.starterSetup)} + ${euro(PRICES.starterMonthly)}/m, GROEI ${euro(PRICES.groeiSetup)} + ${euro(PRICES.groeiMonthly)}/m. Alles excl. btw. Webshop vanaf +${euro(PRICES.webshopSetupFrom)}. Zie onze tarievenpagina of plan een gratis gesprek.`,
  };
}

/** Automatisatie-pagina's (footer Automatisatie), geen nieuwe site verplicht */
export const faqWatKostAutomatisatie: FaqItem = {
  q: "Wat kost het?",
  a: `Automatisatie start vanaf ${euro(PRICES.automationSetupFrom)}+ eenmalig (setup op maat). Je hebt geen nieuwe website nodig: we koppelen aan je bestaande site, formulier, mailbox of telefoon. Optioneel onderhoud en monitoring: + ${euro(PRICES.automationMonthlyOptional)}/m. De prijs hangt af van je flows, zie het Automation-pakket op onze tarievenpagina of plan een gratis gesprek.`,
};

/** Website-pagina's waar een nieuwe site het hoofdproduct is */
export const faqWatKostWebsite: FaqItem = {
  q: "Wat kost het?",
  a: `Een website start vanaf ${euro(PRICES.basisSetup)} setup plus ${euro(PRICES.basisMonthly)}/m voor hosting en onderhoud (BASIS). Op de tarievenpagina zie je BASIS, STARTER en GROEI; in een gratis gesprek krijg je een voorstel op maat.`,
};

/**
 * Homepage FAQ - geen prijsvragen (die staan op /tarieven).
 * Alles tussen [[ ]] uit de brief → [VUL IN].
 */
export const faqHome: FaqItem[] = [
  {
    q: "Hoelang duurt het voor mijn website online staat?",
    a: "Een website staat meestal binnen 1 tot 2 weken online, zodra we je teksten en foto's hebben. Een webshop of koppelingen duren langer; dat spreken we vooraf af.",
  },
  {
    q: "Kan ik zelf dingen aanpassen?",
    a: "Kleine tekst- of fotowijzigingen kunnen via het onderhoud. Grotere aanpassingen of nieuwe pagina's plannen we samen, zodat je site snel en netjes blijft.",
  },
  {
    q: "Van wie is de website?",
    a: "Jij blijft eigenaar van je teksten, foto's en domeinnaam. Wij bouwen, hosten en onderhouden de technische kant. Stop je na de minimumperiode, dan zetten we je domein over en krijg je je teksten en foto's mee.",
  },
  {
    q: "Wat zit er in het onderhoud?",
    a: "Domein, hosting, SSL, technische updates en een afgesproken hoeveelheid kleine aanpassingen per maand. Extra werk buiten het pakket kan op regie.",
  },
  {
    q: "Kunnen jullie koppelen met mijn kassa?",
    a: "Dat kan, afhankelijk van je kassasysteem. Voor Smart-ijs koppelden we de webshop met Qguard. We bekijken het samen in een gratis gesprek.",
  },
];

/** Alleen prijsgerelateerde FAQ - geen overlap met faqHome */
export const faqPricing: FaqItem[] = [
  {
    q: "Wat kost een website bij Webamo?",
    a: `BASIS ${euro(PRICES.basisSetup)} + ${euro(PRICES.basisMonthly)}/m, STARTER ${euro(PRICES.starterSetup)} + ${euro(PRICES.starterMonthly)}/m (Populair), GROEI ${euro(PRICES.groeiSetup)} + ${euro(PRICES.groeiMonthly)}/m. Alles excl. 21% btw. Domein, hosting en onderhoud zitten in het maandbedrag.`,
  },
  {
    q: "Wat kost een webshop extra?",
    a: `Webshop bovenop je website: vanaf +${euro(PRICES.webshopSetupFrom)} setup en + ${euro(PRICES.webshopMonthly)}/m onderhoud. Uitbreidingen zoals kassakoppeling zijn op aanvraag.`,
  },
  {
    q: "Wat kost automation?",
    a: `Vanaf ${euro(PRICES.automationSetupFrom)}+ setup op maat. Optioneel: + ${euro(PRICES.automationMonthlyOptional)}/m onderhoud & monitoring. Zonder onderhoudscontract: fixes op regie aan ${euro(PRICES.regieHourly)}/u.`,
  },
  {
    q: "Betaal ik de setup eenmalig?",
    a: "Ja. De setup betaal je één keer. Daarnaast betaal je een vast maandbedrag voor domein, hosting en onderhoud zolang wij dat voor je doen.",
  },
  {
    q: "Kan ik later upgraden van BASIS naar STARTER of GROEI?",
    a: "Ja. Je betaalt het verschil in setup. We bouwen verder op wat er al staat.",
  },
  {
    q: "Is btw inbegrepen?",
    a: "Nee. Alle prijzen zijn excl. 21% btw.",
  },
  {
    q: "Kan ik stoppen met onderhoud?",
    a: "Na een minimumperiode van 12 maanden kun je maandelijks opzeggen met 1 maand opzegtermijn. We regelen dan de overdracht van domein en site.",
  },
];

export const cases: SiteCase[] = [
  {
    slug: "smart-ijs",
    name: "Smart-ijs",
    url: "smart-ijs.be",
    href: "https://smart-ijs.be",
    image: images.cases.smartIjs,
    gallery: [
      images.cases.smartIjsHomeDesktop,
      images.cases.smartIjsDesktop,
    ],
    tags: [
      "Website",
      "Webshop",
      "Afhaalmomenten",
      "Kortingscodes",
      "Qguard",
      "CRM",
      "Dish",
      "Reservaties",
      "Menukaarten",
    ],
    quote: "Online bestellen, afhalen wanneer het past",
    description:
      "IJssalon, bistro en catering in Wingene: webshop met afhaalmomenten, CRM, kassakoppeling met Qguard, Dish voor bistroreservaties, formulieren op maat en menukaarten die ze zelf beheren. Geen online betaling. Alles komt netjes binnen op de toog.",
    results: [],
    whatWeBuilt: [
      "Website op maat",
      "Webshop met bestelflow en afhaalmomenten",
      "Kortingscodes",
      "Kassakoppeling met Qguard",
      "CRM voor bestellingen en klanten",
      "Dish: bistroreservatiesysteem",
      "Reservaties via formulieren op maat",
      "Menukaarten die ze zelf aanpassen",
      "Admin-paneel voor producten en bestellingen",
    ],
    variant: "dark",
  },
  {
    slug: "luxapaint",
    name: "Luxapaint",
    url: "luxapaint.be",
    href: "https://luxapaint.be",
    image: images.cases.luxapaint,
    gallery: [images.cases.luxapaint],
    tags: ["Website", "Basis", "Lokale SEO"],
    quote: "Schilder in Oostkamp, online gevonden",
    description:
      "Basiswebsite voor Luxapaint: een schilderszaak in Oostkamp die online gevonden wil worden en een duidelijke eerste indruk wil geven.",
    results: [],
    whatWeBuilt: [
      "Website op maat (Basis-pakket)",
      "Duidelijke diensten en werkwijze",
      "Contact via WhatsApp en offerteknop",
      "Lokale SEO voor Oostkamp en omstreken",
    ],
    variant: "warm",
  },
  {
    slug: "rb-schilderwerken",
    name: "RB Schilderwerken",
    url: "rbschilderwerken.be",
    href: "https://www.rbschilderwerken.be",
    image: images.cases.rbSchilderwerken,
    tags: ["Website", "Design", "Lokale SEO"],
    quote: "Een frisse start, meteen professioneel online.",
    description:
      "RB Schilderwerken is een schildersbedrijf uit Torhout dat in 2025 startte. Zonder online aanwezigheid moest de zaak meteen vertrouwen wekken en vindbaar zijn bij particulieren en aannemers in West-Vlaanderen.",
    results: [
      "Professionele uitstraling vanaf de eerste dag",
      "Vindbaar op 'schilder Torhout' en omstreken",
      "Offerteaanvragen via WhatsApp en e-mail",
      "Realisaties met voor- en na-beelden in de kijker",
    ],
    whatWeBuilt: [
      "Conversiegerichte website op maat",
      "Realisaties met voor-na beelden",
      "Lokale SEO voor Torhout en West-Vlaanderen",
      "Offerteflow via formulier en WhatsApp",
      "Mobiel-first design met snelle laadtijden",
    ],
    testimonialText:
      "Webamo zette mijn vakmanschap meteen professioneel online. De site oogt strak en klanten vinden me nu makkelijk terug.",
    testimonialAuthor: "Rufino",
    testimonialRole: "RB Schilderwerken",
    variant: "dark",
  },
  {
    slug: "van-waes-schilderwerken",
    name: "Van Waes Schilderwerken",
    url: "swvanwaes.be",
    href: "https://www.swvanwaes.be",
    image: images.cases.vanWaesSchilderwerken,
    tags: ["Website", "CRM", "Lead Management"],
    quote: "Vakmanschap dat blijft.",
    description:
      "Van Waes Schilderwerken is een schildersbedrijf uit Oostende, actief aan de kust en in het binnenland. Elke offerteaanvraag moest automatisch worden opgevolgd, zodat er meer tijd is voor het vakwerk en minder voor administratie.",
    results: [
      "Professionele uitstraling voor binnen- en buitenschilderwerk",
      "Automatische opvolging van elke lead via Airtable",
      "Automatische bevestigingsmail naar elke aanvrager",
      "Vindbaar in Oostende, Bredene, Middelkerke en De Haan",
    ],
    whatWeBuilt: [
      "Conversiegerichte website op maat",
      "Airtable CRM voor leadopvolging",
      "Automatische bevestigingsmail naar klant",
      "Realisatiesgalerij met totaal- en detailbeelden",
      "Lokale SEO voor de kustregio",
    ],
    variant: "warm",
  },
  {
    slug: "dakralux",
    name: "Dakralux",
    url: "dakralux.be",
    href: "https://www.dakralux.be",
    image: images.cases.dakralux,
    tags: ["Website", "CRM", "Lead Management"],
    quote: "Van 0 naar online gevonden in 6 maanden.",
    description:
      "Dakralux is een dakdekkersbedrijf uit West-Vlaanderen zonder sterke online aanwezigheid. Ze verloren dagelijks leads aan concurrenten.",
    results: [
      "Van 0 naar online gevonden in 6 maanden",
      "Automatische opvolging van elke lead via Airtable",
    ],
    whatWeBuilt: [
      "Conversiegerichte website op maat",
      "Google Business Profile optimalisatie",
      "Airtable CRM voor leadopvolging",
      "Automatische bevestigingsmail naar klant",
      "Mobiel-first design met snelle laadtijden",
    ],
    testimonialText:
      "Ik ben enorm tevreden over mijn nieuwe website. Alles werd heel professioneel gemaakt en volledig naar mijn wensen.",
    testimonialAuthor: "Robby Seynaeve",
    testimonialRole: "Dakralux",
    variant: "dark",
  },
  {
    slug: "kh-reflexologie",
    name: "KH Reflexologie",
    url: "kimberleyhwong.com",
    href: "https://www.kimberleyhwong.com",
    image: images.cases.khReflexologie,
    tags: ["Website", "Design", "Conversie"],
    quote: "Even ontsnappen aan het 'moeten'.",
    description:
      "KH Reflexologie is een reflexologiepraktijk in Sint-Andries, bij Brugge. De nieuwe site moest de warme, rustgevende sfeer van de praktijk uitstralen en bezoekers uitnodigen om een afspraak te boeken.",
    results: [
      "Warme uitstraling die past bij de praktijk",
      "Nieuwe afspraakaanvragen via het contactformulier",
      "Vindbaar op voetreflexologie in en rond Brugge",
      "Mobiel geoptimaliseerde website",
    ],
    whatWeBuilt: [
      "Volledig op maat ontworpen website",
      "Rustgevende huisstijl vertaald naar web",
      "Contactformulier voor afspraken",
      "Lokale SEO voor Brugge en omgeving",
      "Mobiel-first design met snelle laadtijden",
    ],
    variant: "warm",
  },
];


/** Websitepakketten - setup + maandelijks onderhoud (domein/hosting inbegrepen). */
export const websitePlans: Plan[] = [
  {
    id: "basis",
    name: "Basis",
    price: euro(PRICES.basisSetup),
    monthlyAmount: PRICES.basisMonthly,
    sub: "onderhoud",
    tagline: "Online staan, professioneel.",
    features: [
      "Professionele website op maat",
      "Werkt perfect op gsm",
      "Contactformulier: aanvragen in je mailbox",
      "Technische SEO: snel, en Google leest alles",
      "Domein + hosting inbegrepen",
      "Onderhoud inbegrepen",
    ],
    homeFeatures: [
      "Professionele website op maat",
      "Werkt perfect op gsm",
      "Contactformulier: aanvragen in je mailbox",
      "Domein, hosting en onderhoud inbegrepen",
    ],
    cta: "Start met BASIS",
    ctaHref: "/contact",
  },
  {
    id: "starter",
    name: "Starter",
    price: euro(PRICES.starterSetup),
    monthlyAmount: PRICES.starterMonthly,
    sub: "onderhoud",
    tagline: "Gevonden worden in jouw regio.",
    badge: "Populair",
    features: [
      "Alles van BASIS",
      "Volledige lokale SEO: elke dienst en je belangrijkste gemeentes een eigen pagina",
      "Google Bedrijfsprofiel opgezet: zichtbaar in Google Maps",
      "Geoptimaliseerd voor AI-zoekmachines (ChatGPT, Google AI)",
      "Aanvragen automatisch in je klantenlijst (CRM)",
      "Automatische bevestiging naar je klant",
    ],
    homeFeatures: [
      "Alles van BASIS",
      "Volledige lokale SEO + Google Bedrijfsprofiel",
      "Aanvragen automatisch in je CRM",
      "Automatische bevestiging naar je klant",
    ],
    cta: "Meest gekozen",
    ctaHref: "/contact",
    featured: true,
  },
  {
    id: "groei",
    name: "Groei",
    price: euro(PRICES.groeiSetup),
    monthlyAmount: PRICES.groeiMonthly,
    sub: "onderhoud",
    tagline: "Gevonden worden, en alles loopt vanzelf.",
    features: [
      "Alles van STARTER",
      "Automatische opvolging: geen enkele aanvraag valt nog tussen de mazen",
      "Automatisch elke klant om een Google-review vragen na een klus of aankoop (dezelfde vraag naar alle klanten, zonder filter)",
      "Maandelijkse rapportage: hoeveel aanvragen en bezoekers je site oplevert",
      "Persoonlijke opstart en uitleg",
    ],
    homeFeatures: [
      "Alles van STARTER",
      "Automatische opvolging van aanvragen",
      "Automatisch elke klant om een Google-review vragen",
      "Maandelijkse rapportage",
    ],
    cta: "Wil ik groeien",
    ctaHref: "/contact",
  },
];

/** Webshop als uitbreiding (geen 4e pakketkaart). */
export const webshopAddon = {
  title: "Webshop, bovenop je website",
  setupLabel: `+ vanaf ${euro(PRICES.webshopSetupFrom)}`,
  monthlyLabel: `+ ${euro(PRICES.webshopMonthly)}/m onderhoud`,
  features: [
    "Tot 50 producten",
    "Online betalen (Mollie/Stripe) of betalen bij afhaling",
    "Bevestigingsmail naar klant en zaak",
    "Eigen beheerpaneel voor producten en bestellingen",
  ],
  note: "Uitbreidingen op maat: koppeling met je kassa, afhaalmomenten, varianten, kortingscodes, nieuwsbrief. Prijs op aanvraag.",
  cta: "Vraag offerte aan",
  ctaHref: "/contact",
} as const;

/** Automation - exacte inhoud behouden. */
export const automationPlan: Plan = {
  id: "automation",
  name: "Automation",
  price: `${euro(PRICES.automationSetupFrom)}+`,
  sub: "setup op maat, eenmalig",
  monthly: `Optioneel: + ${euro(PRICES.automationMonthlyOptional)}/m`,
  monthlyAmount: PRICES.automationMonthlyOptional,
  monthlyOptional: true,
  monthlySub: "Onderhoud & monitoring van je automations",
  features: [
    "Werkt met je bestaande website, geen nieuwe site nodig",
    "Leadmachine: scoring, prioriteit & Airtable CRM",
    "Automatische bevestiging & opvolging van leads",
    "WhatsApp-automatisatie en chatflows op maat",
    "Review automation (meer Google-reviews, automatisch)",
    "Offerte-, intake- en afspraakflows",
    "E-mailflows & herinneringen (Make / Zapier / SMTP)",
    "Koppelingen met tools die jij al gebruikt",
  ],
  cta: "Bespreek je flow",
  ctaHref: "/contact",
  footnote: `Zonder onderhoudscontract: fixes op regie aan ${euro(PRICES.regieHourly)}/u`,
};

export const sectorExtras: SectorExtraColumn[] = [
  {
    id: "horeca",
    title: "Horeca & food",
    items: [
      "Menukaart die je zelf aanpast",
      "Reservaties: je bestaande systeem (Resengo, Zenchef, TheFork, ...) ingebouwd in je site, inbegrepen",
      "Online bestellen en afhalen (zie Webshop)",
      "Koppeling met je kassa: op aanvraag",
      "Eigen reservatiesysteem op maat: op aanvraag",
    ],
  },
  {
    id: "vakmannen",
    title: "Vakmannen",
    items: [
      "Offerteformulier met foto's",
      "Aanvragen automatisch in je CRM",
      "Automatisch elke klant om een review vragen na een klus",
      "Realisaties/portfolio die je zelf aanvult",
    ],
  },
];

/** Alle plannen voor backwards-compat (website + automation). */
export const plans: Plan[] = [...websitePlans, automationPlan];

/** Uitgebreide automatisatie-diensten (dienstenpagina) */
export const automationServices = {
  title: "Automations die administratie wegnemen",
  body: "Aanvragen in je CRM, nieuwsbrief, reservaties en opvolging, zodat jij minder manueel werk hebt achter de toog of op kantoor.",
  bullets: [
    "Formulier → CRM (met bijlagen zoals foto's)",
    "Automatische bevestiging naar de klant",
    "Nieuwsbrief en kortingscodes",
    "Reservaties en herinneringen",
    "Koppelingen met tools die jij al gebruikt",
    "Maatwerk: we bouwen wat jouw proces nodig heeft",
  ],
};

export const vakmanCaseSlugs = [
  "luxapaint",
  "rb-schilderwerken",
  "van-waes-schilderwerken",
  "dakralux",
] as const;

export function getCase(slug: string) {
  return cases.find((c) => c.slug === slug);
}
