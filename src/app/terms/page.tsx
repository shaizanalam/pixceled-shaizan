import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/LegalPageLayout";
import { PROFILE } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Terms",
  description: `Terms of use for ${PROFILE.name}'s portfolio, project showcase, and repository links.`,
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    title: `Terms | ${PROFILE.name}`,
    description: `Terms of use for ${PROFILE.name}'s portfolio.`,
    url: "/terms",
    type: "website",
  },
};

const TERMS_SECTIONS = [
  {
    heading: "Using this site",
    body: "Feel free to explore the interactive side-scroller, inspect the shipped project cartridges, and reach out about full-stack, AI, or hardware collaborations.",
  },
  {
    heading: "Work shown here",
    body: `All project descriptions, custom pixel art scenes, and repository links belong to ${PROFILE.name} and their respective partner teams or institutions.`,
  },
  {
    heading: "Information on the site",
    body: "Technical stacks, deployment statuses, and project details are presented for portfolio showcase and open-source exploration.",
  },
  {
    heading: "Links to other sites",
    body: "External links (such as GitHub, techfestkps.com, and chhattisgarhcoachinginstitute.com) navigate to separate platforms with their own policies.",
  },
  {
    heading: "Changes",
    body: "These notes may be updated alongside new project cartridges, club updates, or site refinements.",
  },
  {
    heading: "Contact",
    body: `Questions about collaborations or repositories? Visit ${PROFILE.website} or github.com/${PROFILE.githubHandle}.`,
  },
];

export default function TermsPage() {
  return <LegalPageLayout title="Terms" sections={TERMS_SECTIONS} />;
}
