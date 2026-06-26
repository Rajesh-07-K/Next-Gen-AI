import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-primary",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-secondary",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NeuralFlow AI — Intelligent Data Automation Platform",
  description:
    "NeuralFlow AI automates your data workflows with intelligent neural pipelines. Cut manual work by 90%, scale without limits, and ship 10× faster.",
  robots: "index, follow",
  alternates: { canonical: "https://neuralflow.ai" },
  openGraph: {
    title: "NeuralFlow AI — Intelligent Data Automation Platform",
    description:
      "Automate your data workflows with intelligent neural pipelines. Join 5,000+ teams saving 20+ hours per week.",
    type: "website",
    url: "https://neuralflow.ai",
    images: [{ url: "https://neuralflow.ai/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "NeuralFlow AI — Intelligent Data Automation Platform",
    description:
      "Automate your data workflows with intelligent neural pipelines. Join 5,000+ teams saving 20+ hours per week.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "NeuralFlow AI",
  description:
    "Intelligent data automation platform powered by neural pipelines. Automate workflows, analyse data, and scale operations without engineering overhead.",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: "https://neuralflow.ai",
  offers: [
    {
      "@type": "Offer",
      name: "Starter",
      price: "999",
      priceCurrency: "INR",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        billingDuration: "P1M",
      },
    },
    {
      "@type": "Offer",
      name: "Pro",
      price: "2499",
      priceCurrency: "INR",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        billingDuration: "P1M",
      },
    },
    {
      "@type": "Offer",
      name: "Enterprise",
      price: "5999",
      priceCurrency: "INR",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        billingDuration: "P1M",
      },
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "1482",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href="https://neuralflow.ai" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-bg text-text-main font-secondary antialiased">
        {children}
      </body>
    </html>
  );
}
