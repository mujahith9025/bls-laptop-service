import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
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
  themeColor: "#F5F3EE",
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

/**
 * Blocking synchronous pre-paint initializer:
 * Strictly sets "light" on first visit regardless of OS scheme, applying "dark"
 * only if the user previously persisted "dark" in localStorage("bls-theme").
 */
const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("bls-theme");var m=t==="dark"?"dark":"light";var r=document.documentElement;r.dataset.theme=m;r.style.colorScheme=m;var meta=document.querySelector('meta[name="theme-color"]');if(meta){meta.setAttribute("content",m==="dark"?"#101827":"#F5F3EE");}}catch(e){document.documentElement.dataset.theme="light";document.documentElement.style.colorScheme="light";}})();`;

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
      data-theme="light"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-canvas text-ink antialiased selection:bg-signal selection:text-obsidian">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <ThemeProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
          >
            Skip to main content
          </a>
          {children}
        </ThemeProvider>
        {isVercelRuntime && <Analytics />}
        {isVercelRuntime && <SpeedInsights />}
      </body>
    </html>
  );
}
