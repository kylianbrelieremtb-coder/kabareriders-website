import "./globals.css";
import { Squada_One, Jost } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ShopOverlayProvider from "@/components/ShopOverlay";
import { getContent } from "@/lib/content";
import { SOCIALS } from "@/lib/socials";

const squada = Squada_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-squada",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://kabareriders.com";

// Fiche d'identité lue par Google : relie KABARE, SAS KABARE et Kabare Riders.
const ORGANIZATION_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Kabare Riders",
  legalName: "SAS KABARE",
  alternateName: ["KABARE", "SAS KABARE"],
  url: SITE_URL,
  logo: `${SITE_URL}/icon.png`,
  image: `${SITE_URL}/icon.png`,
  email: "contact@kabareriders.com",
  description:
    "SAS KABARE (Kabare Riders) conçoit et construit des pistes VTT et bike parks, et organise des événements et shows VTT dans le Luberon et le Vaucluse.",
  foundingDate: "2026-10",
  founders: [
    { "@type": "Person", name: "Kylian Brelière" },
    { "@type": "Person", name: "Robin Picca-Mansuy" },
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "366 Chemin des Chênes Blancs",
    addressLocality: "Saint-Saturnin-lès-Apt",
    postalCode: "84490",
    addressRegion: "Vaucluse",
    addressCountry: "FR",
  },
  areaServed: "FR",
  identifier: { "@type": "PropertyValue", propertyID: "SIREN", value: "131310989" },
  sameAs: SOCIALS.map((s) => s.url).filter(Boolean),
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Kabare Riders | Construction de pistes VTT, événements et shows dans le Luberon",
    template: "%s | Kabare Riders",
  },
  description:
    "Kabare Riders construit des pistes VTT (descente, enduro, pumptrack, bike parks, dual) et organise des événements et shows VTT dans le Luberon et le Vaucluse. Création de piste VTT sur mesure pour collectivités et partenaires.",
  keywords: [
    "KABARE",
    "SAS KABARE",
    "KABARE VTT",
    "Kabare Riders",
    "construction de piste VTT",
    "création de piste VTT",
    "aménagement bike park",
    "aménagement bike park collectivité",
    "construction piste VTT collectivité",
    "événement VTT Vaucluse",
    "événement VTT Luberon",
    "organisation événement sportif VTT",
    "bike park",
    "pumptrack",
    "piste dual VTT",
    "Saint-Saturnin-lès-Apt",
  ],
  authors: [{ name: "Kabare Riders" }],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE_URL,
    siteName: "Kabare Riders",
    title: "Kabare Riders | Construction de pistes VTT et événements dans le Luberon",
    description:
      "Création de pistes VTT, organisation d'événements, shows et initiations. On construit et on fait vivre le VTT.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  themeColor: "#C76520",
};

export default async function RootLayout({ children }) {
  const { logo } = await getContent();
  return (
    <html lang="fr" className={`${squada.variable} ${jost.variable}`}>
      <body className="font-body bg-beige text-marron antialiased flex min-h-screen flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_JSONLD) }}
        />
        <ShopOverlayProvider>
          <Header logo={logo} />
          <main className="flex-1">{children}</main>
          <Footer />
        </ShopOverlayProvider>
      </body>
    </html>
  );
}
