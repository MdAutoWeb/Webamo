import { images } from "@/lib/images";
import { SITE_URL } from "@/lib/site";

export const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "ProfessionalService"],
  "@id": `${SITE_URL}/#organization`,
  name: "Webamo",
  image: `${SITE_URL}${images.brand.logo}`,
  url: SITE_URL,
  telephone: "+32493527360",
  email: "info@webamo.be",
  priceRange: "€€",
  taxID: "BE1038257613",
  vatID: "BE1038257613",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Tulpenstraat 27",
    postalCode: "8020",
    addressLocality: "Oostkamp",
    addressRegion: "West-Vlaanderen",
    addressCountry: "BE",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 51.155,
    longitude: 3.231,
  },
  areaServed: [
    "Oostkamp",
    "Brugge",
    "Torhout",
    "Zedelgem",
    "Wingene",
    "West-Vlaanderen",
    "Vlaanderen",
  ],
  description:
    "Websites, webshops en automations voor lokale zaken in Oostkamp, Brugge en West-Vlaanderen.",
  sameAs: [
    "https://www.facebook.com/profile.php?id=61577447082676",
    "https://www.linkedin.com/company/webamo",
  ],
} as const;

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: "Webamo",
  url: SITE_URL,
  publisher: { "@id": `${SITE_URL}/#organization` },
} as const;

export const contactPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": `${SITE_URL}/contact#webpage`,
  url: `${SITE_URL}/contact`,
  name: "Contact",
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": `${SITE_URL}/#organization` },
  mainEntity: { "@id": `${SITE_URL}/#organization` },
} as const;

export const homePageJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${SITE_URL}/#webpage`,
  url: SITE_URL,
  name: "Website of webshop laten maken | Brugge & West-Vlaanderen | Webamo",
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": `${SITE_URL}/#organization` },
  mainEntity: { "@id": `${SITE_URL}/#organization` },
} as const;
