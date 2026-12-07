import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const SITE_TITLE =
  "Dipak Gawale — Full Stack Developer | React, Next.js, Node.js & Shopify";
const SITE_DESCRIPTION =
  "Personal developer portfolio of Dipak Gawale — Full Stack Developer with 4+ years of experience building scalable Next.js applications, custom Shopify storefronts, and AI-accelerated workflows in Surat, India.";

export const metadata: Metadata = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    "Dipak Gawale",
    "Full Stack Developer",
    "Next.js Developer",
    "React.js Developer",
    "Shopify Developer",
    "Node.js",
    "MongoDB Atlas",
    "Surat India",
  ],
  authors: [{ name: "Dipak Gawale", url: "https://ktc-b-wing.vercel.app/" }],
  creator: "Dipak Gawale",
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    siteName: "DIPAK.DEV",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Dipak Gawale",
  alternateName: "DIPAK.DEV",
  jobTitle: "Full Stack Developer",
  description: SITE_DESCRIPTION,
  email: "mailto:gawaledipak109@gmail.com",
  telephone: "+91 8160711253",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Surat",
    addressRegion: "Gujarat",
    addressCountry: "IN",
  },
  knowsAbout: [
    "React.js",
    "Next.js",
    "Node.js",
    "TypeScript",
    "MongoDB Atlas",
    "Shopify Liquid",
    "Metafields",
    "Metaobjects",
    "JSON-LD Schema",
    "AI-Assisted Development",
  ],
  sameAs: [
    "https://ktc-b-wing.vercel.app/",
    "https://www.ellitee.com/",
    "https://www.underpinningslingerie.com/",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-[#09090B] font-sans text-[#FAFAFA] antialiased">
        {children}
      </body>
    </html>
  );
}
