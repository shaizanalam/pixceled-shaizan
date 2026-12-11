import type { Metadata, Viewport } from "next";
import { Figtree, Pixelify_Sans } from "next/font/google";
import { PROFILE } from "@/data/portfolio";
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

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.website),
  title: `${PROFILE.name} | Full-Stack Developer, AI Builder & IoT Tinkerer`,
  description:
    "Shaizan Alam (Shaizan) — Full-Stack Developer, AI Builder & IoT Tinkerer from Chhattisgarh, India. Creator of Chhattisgarh Coaching Institute (CCI), XPLORA 6.0, Gillu AI, and President of Turing Tribe Club.",
  keywords: [
    "Shaizan",
    "Shaizan Alam",
    "Full-Stack Developer",
    "AI Builder",
    "IoT Tinkerer",
    "Next.js",
    "React",
    "TypeScript",
    "XPLORA 6.0",
    "Chhattisgarh Coaching Institute",
    "Gillu AI",
    "Turing Tribe Club",
  ],
  authors: [{ name: PROFILE.name, url: PROFILE.website }],
  creator: PROFILE.name,
  verification: {
    google: "FMZmYP8fD5Fb2r5-ajOP3C53QVIq9kKIFSzV_ensm34",
  },
  openGraph: {
    title: `${PROFILE.name} — Full-Stack Developer & AI Builder`,
    description:
      "Official portfolio of Shaizan Alam — Full-stack web platforms, bilingual AI assistants, WebRTC apps, and ESP32 IoT builds.",
    url: PROFILE.website,
    siteName: PROFILE.name,
    locale: "en_US",
    type: "website",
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
