import type { Metadata } from "next";
import { HomeClient } from "@/components/HomeClient";
import { CARTRIDGES, FAQS, PROFILE } from "@/data/portfolio";
import { getSiteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  const siteUrl = getSiteUrl();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: PROFILE.name,
        alternateName: PROFILE.shortName,
        url: siteUrl,
        description: PROFILE.heroIntro,
        jobTitle: PROFILE.playerClass,
        address: {
          "@type": "PostalAddress",
          addressRegion: "Chhattisgarh",
          addressCountry: "IN",
        },
        alumniOf: {
          "@type": "EducationalOrganization",
          name: "Krishna Public School",
        },
        memberOf: {
          "@type": "Organization",
          name: "Turing Tribe Club",
        },
        knowsAbout: [
          "React",
          "Next.js",
          "TypeScript",
          "Tailwind CSS",
          "Supabase",
          "PostgreSQL",
          "Python",
          "Flask",
          "Gemini API",
          "Groq",
          "ESP32",
          "Arduino",
          "WebRTC",
        ],
        sameAs: [
          PROFILE.githubUrl,
          PROFILE.website,
          "https://techfestkps.com",
          "https://www.chhattisgarhcoachinginstitute.com/",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: `${PROFILE.name} — Portfolio`,
        description: PROFILE.heroIntro,
        publisher: { "@id": `${siteUrl}/#person` },
        inLanguage: "en-US",
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}/#profilepage`,
        url: siteUrl,
        name: `${PROFILE.name} | Full-Stack Developer, AI Builder & IoT Tinkerer`,
        mainEntity: { "@id": `${siteUrl}/#person` },
        isPartOf: { "@id": `${siteUrl}/#website` },
      },
      {
        "@type": "ItemList",
        "@id": `${siteUrl}/#projects`,
        name: "Featured Projects by Shaizan Alam",
        itemListElement: CARTRIDGES.map((item, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: {
            "@type": "SoftwareApplication",
            name: item.title,
            description: item.body,
            applicationCategory: item.genre,
            url: item.liveUrl || item.sourceUrl || siteUrl,
            author: { "@id": `${siteUrl}/#person` },
          },
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${siteUrl}/#faq`,
        mainEntity: FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeClient />
    </>
  );
}
