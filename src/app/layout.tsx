import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { images } from "@/lib/images";
import { homePageJsonLd, localBusinessJsonLd, websiteJsonLd } from "@/lib/local-business-schema";
import { SITE_URL } from "@/lib/site";
import { defaultOgImages, defaultTwitter } from "@/lib/site-metadata";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Website of webshop laten maken | Brugge & West-Vlaanderen | Webamo",
    template: "%s | Webamo",
  },
  description:
    "Website of webshop laten maken in Brugge, Oostkamp en West-Vlaanderen? Voor horeca, food, winkels en vakmannen. Vanaf €695 excl. btw.",
  metadataBase: new URL(SITE_URL),
  openGraph: {
    siteName: "Webamo",
    locale: "nl_BE",
    type: "website",
    images: defaultOgImages,
  },
  twitter: defaultTwitter,
  alternates: { canonical: SITE_URL },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [{ url: images.brand.favicon, sizes: "32x32", type: "image/png" }],
    apple: [{ url: images.brand.favicon, sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="nl" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
