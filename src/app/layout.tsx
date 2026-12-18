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
    default: "Tapecut Studios | Flagship Web Engineering & Digital Architecture",
    template: "%s | Tapecut Studios",
  },
  description:
    "New Delhi-based web engineering and digital product studio building high-converting Next.js platforms, luxury brand flagships, AI workflows, and custom full-stack systems for global teams.",
  openGraph: {
    title: "Tapecut Studios | Flagship Web Engineering & Digital Architecture",
    description:
      "Senior engineers and designers architecting custom web platforms, luxury hospitality systems, and AI-powered products.",
    url: "https://tapecut.info",
    siteName: "Tapecut Studios",
    type: "website",
  },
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
        <SmoothScroll>
          <Preloader />
          <CustomCursor />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <GlobalHUD />
        </SmoothScroll>
      </body>
    </html>
  );
}