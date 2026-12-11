import type { Metadata, Viewport } from "next";
import { Figtree, Pixelify_Sans } from "next/font/google";
import { PROFILE } from "@/data/portfolio";
import { getSiteUrl } from "@/lib/seo";
import "./globals.css";

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-figtree",
  display: "swap",
});

const pixelifySans = Pixelify_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-pixelify-sans",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: `${PROFILE.name} Portfolio`,
  title: {
    default: `${PROFILE.name} | Full-Stack Developer, AI Builder & IoT Tinkerer`,
    template: `%s | ${PROFILE.name}`,
  },
  description:
    "Shaizan Alam (Shaizan) — Full-Stack Developer, AI Builder & IoT Tinkerer from Chhattisgarh, India. Creator of Chhattisgarh Coaching Institute (CCI), XPLORA 6.0, Gillu AI, NutriMentor, and President of Turing Tribe Club.",
  keywords: [
    "Shaizan",
    "Shaizan Alam",
    "Shaizan Alam portfolio",
    "Shaizan Alam Chhattisgarh",
    "Full-Stack Developer India",
    "AI Builder",
    "IoT Tinkerer",
    "Next.js",
    "React",
    "TypeScript",
    "XPLORA 6.0",
    "Chhattisgarh Coaching Institute",
    "CCI LearnHub",
    "Gillu AI",
    "NutriMentor",
    "AI Smart Farming",
    "Alam's Frame",
    "Turing Tribe Club",
    "Krishna Public School",
    "ESP32",
    "WebRTC",
  ],
  authors: [{ name: PROFILE.name, url: siteUrl }],
  creator: PROFILE.name,
  publisher: PROFILE.name,
  referrer: "origin-when-cross-origin",
  category: "technology",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: ["/icon.svg"],
  },
  manifest: "/manifest.webmanifest",
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "FMZmYP8fD5Fb2r5-ajOP3C53QVIq9kKIFSzV_ensm34",
  },
  openGraph: {
    title: `${PROFILE.name} — Full-Stack Developer, AI Builder & IoT Tinkerer`,
    description:
      "Official portfolio of Shaizan Alam — Full-stack web platforms, bilingual AI assistants, WebRTC apps, and ESP32 IoT builds.",
    url: siteUrl,
    siteName: PROFILE.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — Full-Stack Developer, AI Builder & IoT Tinkerer`,
    description:
      "Official portfolio of Shaizan Alam — XPLORA 6.0, CCI LearnHub, Gillu AI, NutriMentor & ESP32 IoT.",
  },
};

export const viewport: Viewport = {
  themeColor: "#8ed2f2",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${figtree.variable} ${pixelifySans.variable}`}
    >
      <body className="antialiased selection:bg-[#f29b38] selection:text-[#15111f]">
        {children}
      </body>
    </html>
  );
}
