import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { BUSINESS } from "@/data/business";
import { buildLocalBusinessJsonLd, getMetadataBase } from "@/lib/seo";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#060911",
  width: "device-width",
  initialScale: 1,
};

const resolvedMetadataBase = getMetadataBase();

export const metadata: Metadata = {
  ...(resolvedMetadataBase ? { metadataBase: resolvedMetadataBase } : {}),
  title: {
    default:
      "BLS Laptop Service — Precision Laptop, Desktop, Mobile & Custom PC Studio | Old Pallavaram",
    template: "%s | BLS Laptop Service",
  },
  description:
    "All-brand chip-level laptop & desktop repair, custom PC builds, and mobile & tablet service at Plot No. 78, Pallava Garden, Old Pallavaram, Chennai.",
  keywords: [
    "BLS Laptop Service",
    "Laptop service in Old Pallavaram",
    "Laptop repair in Pallavaram",
    "Desktop service in Old Pallavaram",
    "Custom PC builds in Chennai",
    "Mobile service in Old Pallavaram",
    "Tablet service in Chennai",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: BUSINESS.identity.name,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessJsonLd = buildLocalBusinessJsonLd();
  const isVercelRuntime = Boolean(process.env.VERCEL);

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-obsidian text-ink-light antialiased selection:bg-cyan-bright selection:text-obsidian">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-cyan-bright focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-obsidian"
        >
          Skip to main content
        </a>
        {children}
        {isVercelRuntime && <Analytics />}
        {isVercelRuntime && <SpeedInsights />}
      </body>
    </html>
  );
}
