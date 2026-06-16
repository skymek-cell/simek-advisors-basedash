import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });

const SITE_URL = "https://simek-advisors-basedash.vercel.app"; // PLACEHOLDER — replace with custom domain.

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Simek Advisors — Strategic finance & fractional CFO for San Diego small businesses",
  description:
    "Fractional CFO, FP&A, pricing, and forecasting for San Diego small businesses. Eight years inside subscription companies, including the analysis behind Ultra/Mint Mobile's T-Mobile acquisition.",
  openGraph: {
    title: "Simek Advisors",
    description:
      "Strategic finance and fractional CFO for San Diego small businesses. The finance partner who finds what your books don't show.",
    url: SITE_URL,
    siteName: "Simek Advisors",
    images: [{ url: "/og.svg", width: 1200, height: 630 }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Simek Advisors",
    description: "Strategic finance for San Diego small businesses.",
    images: ["/og.svg"],
  },
  alternates: { canonical: SITE_URL },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Simek Advisors",
  description:
    "Fractional CFO, FP&A, pricing, and forecasting consultancy for San Diego small businesses and subscription companies.",
  url: SITE_URL,
  email: "simekmatt@gmail.com",
  telephone: "+1-714-457-5023",
  address: {
    "@type": "PostalAddress",
    addressLocality: "San Diego",
    addressRegion: "CA",
    addressCountry: "US",
  },
  areaServed: "San Diego County, CA",
  founder: { "@type": "Person", name: "Matthew Simek" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={geist.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
      </head>
      <body className="font-sans bg-bg-base text-text-primary antialiased">{children}</body>
    </html>
  );
}
