import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/LegalPageLayout";
import { PROFILE } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Privacy",
  description: `Privacy policy for ${PROFILE.name}'s portfolio and project inquiry form.`,
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    title: `Privacy | ${PROFILE.name}`,
    description: `Privacy policy for ${PROFILE.name}'s portfolio.`,
    url: "/privacy",
    type: "website",
  },
};

const PRIVACY_SECTIONS = [
  {
    heading: "What this covers",
    body: `This privacy notice explains how information is handled when you explore ${PROFILE.name}'s portfolio or submit a collaboration note.`,
  },
  {
    heading: "What we collect",
    body: "Only the details you actively enter into the contact form—your name, email address, optional topic selection, and project message.",
  },
  {
    heading: "Who helps us",
    body: "Static hosting and standard web infrastructure deliver the site cleanly without third-party ad trackers or data brokers.",
  },
  {
    heading: "Cookies",
    body: "This site sets zero advertising or tracking cookies. Any interactive state (such as collected World 1 coins or open FAQ sections) lives strictly in your current browser session.",
  },
  {
    heading: "How long we keep it",
    body: "Messages sent during collaboration discussions are kept only as long as relevant to the project and removed upon request.",
  },
  {
    heading: "Your rights",
    body: `You can reach out anytime via ${PROFILE.website} or github.com/${PROFILE.githubHandle} with questions about data or privacy.`,
  },
];

export default function PrivacyPage() {
  return <LegalPageLayout title="Privacy" sections={PRIVACY_SECTIONS} />;
}
