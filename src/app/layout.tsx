// src/app/layout.tsx
import type { Metadata, Viewport } from "next";
import {
  Instrument_Serif,
  Inter,
  JetBrains_Mono,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";
import { Preloader } from "@/components/ui/Preloader";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Navbar } from "@/components/navigation/Navbar";
import { GlobalHUD } from "@/components/GlobalHUD";
import { Footer } from "@/components/sections/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#f5f3ee",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://tapecut.info"),
  title: {
    default:
      "Tapecut Studios | Web Development Agency in Delhi & Custom Next.js Builds",
    template: "%s | Tapecut Studios",
  },
  description:
    "Tapecut Studios is a Delhi-based web development agency building custom mobile-first Next.js websites, booking engines, hospitality & clinic portals, and web apps.",
  keywords: [
    "Tapecut Studios",
    "Tapecut",
    "web development agency in Delhi",
    "website development Delhi",
    "web developers Delhi NCR",
    "Next.js agency India",
    "custom web applications",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title:
      "Tapecut Studios | Web Development Agency in Delhi & Custom Next.js Builds",
    description:
      "Custom mobile-first Next.js websites, booking engines, dental & hotel platforms, and production web apps engineered in Delhi.",
    url: "https://tapecut.info",
    siteName: "Tapecut Studios",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tapecut Studios | Web Development Agency in Delhi",
    description:
      "Custom Next.js websites, portals, and SEO/GEO/AEO architecture from Delhi NCR.",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://tapecut.info/#organization",
      name: "Tapecut Studios",
      alternateName: ["Tapecut", "Tapecut.info"],
      url: "https://tapecut.info",
      email: "workplace4568@gmail.com",
      telephone: "+91-79831-15325",
      sameAs: ["https://tapecut.online", "https://lakshyapgonlyforboys.co.in"],
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://tapecut.info/#localbusiness",
      name: "Tapecut Studios",
      url: "https://tapecut.info",
      telephone: "+91-79831-15325",
      email: "workplace4568@gmail.com",
      priceRange: "₹35,000 - ₹1,20,000",
      address: {
        "@type": "PostalAddress",
        addressLocality: "New Delhi",
        addressRegion: "Delhi",
        addressCountry: "IN",
      },
      areaServed: [
        "New Delhi",
        "Delhi NCR",
        "Faridabad",
        "Gurugram",
        "Noida",
        "India",
      ],
      parentOrganization: { "@id": "https://tapecut.info/#organization" },
    },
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
      className={`${inter.variable} ${spaceGrotesk.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[#f5f3ee] text-[#141312] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <SmoothScroll>
          <Preloader />
          <CustomCursor />
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
          <GlobalHUD />
        </SmoothScroll>
      </body>
    </html>
  );
}
