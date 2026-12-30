import type { Metadata, Viewport } from "next";
import { Inter_Tight, Parisienne } from "next/font/google";
import "./globals.css";

/* ─────────────────────────── fonts ───────────────────────────
   Single source of truth for the brand typography.
   Variables are applied on <html> so every route — including
   CartDrawer and NyxiaHeader, which previously had to import
   the fonts themselves — inherits them automatically. */

const body = Inter_Tight({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const script = Parisienne({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
  display: "swap",
});

/* ─────────────────────────── metadata ─────────────────────────── */

export const metadata: Metadata = {
  metadataBase: new URL("https://nyxia.example"), // ← replace with your real domain
  title: {
    default: "Nyxia — Niche Perfumery",
    template: "%s — Nyxia",
  },
  description:
    "Niche perfumery, composed like a memory. Five extraits — oud, iris, saffron, grey amber, néroli — sourced by hand and numbered in our atelier.",
  keywords: [
    "niche perfume",
    "extrait de parfum",
    "oud",
    "iris",
    "saffron",
    "grey amber",
    "néroli",
    "hand-numbered",
    "Maison Nyxia",
  ],
  applicationName: "Nyxia",
  authors: [{ name: "Maison Nyxia" }],
  creator: "Maison Nyxia",
  publisher: "Maison Nyxia",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Nyxia",
    title: "Nyxia — Niche Perfumery",
    description:
      "Five extraits, each a study in restraint. Sourced by hand, numbered by hand.",
    // images: [
    //   { url: "/og.jpg", width: 1200, height: 630, alt: "Nyxia — Niche Perfumery" },
    // ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nyxia — Niche Perfumery",
    description: "Five extraits, each a study in restraint.",
    // images: ["/og.jpg"],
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
};

/* ─────────────────────────── viewport ─────────────────────────── */

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#E9E1D6" },
    { media: "(prefers-color-scheme: dark)", color: "#31181E" },
  ],
  colorScheme: "light",
};

/* ─────────────────────────── layout ─────────────────────────── */

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${body.variable} ${script.variable} h-full antialiased`}
    >
      <body
        className="
          min-h-full flex flex-col
          bg-[#E9E1D6] text-[#481E20]
          antialiased overflow-x-clip
        "
      >
        {children}
      </body>
    </html>
  );
}
