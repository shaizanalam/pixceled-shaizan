"use client";

import React, { useState } from "react";
import { Navbar } from "./Navbar";
import { FooterSection } from "./FooterSection";
import { NewGameModal } from "./ContactForm";
import { PixelHillDivider } from "./PixelArt";

export interface LegalSection {
  heading: string;
  body: string;
}

export function LegalPageLayout({
  title,
  sections,
}: {
  title: string;
  sections: LegalSection[];
}) {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#fff7e6]">
      <Navbar onOpenContact={() => setContactOpen(true)} />

      <main className="flex-1">
        <section className="bg-[#8ed2f2] px-4 pt-36 pb-20 m:px-8 m:pt-44 m:pb-28">
          <div className="max-w-[800px] mx-auto">
            <h1 className="hero-title text-display leading-[0.86] text-[#fff7e6] hero-wordmark-shadow uppercase">
              {title}
            </h1>
            <p className="ui-label text-[#15111f]/75 mt-5">
              LAST UPDATED 1 NOVEMBER 2026
            </p>
          </div>
        </section>

        <div className="relative bg-[#fff7e6] pt-16 m:pt-24 section-pb px-4 m:px-8">
          <PixelHillDivider colorClass="text-paper" />
          <div className="px-box max-w-[800px] mx-auto bg-[#fff7e6] p-6 m:p-12 grid gap-12">
            {sections.map((sec) => (
              <section key={sec.heading} className="grid gap-4">
                <h2 className="text-h3 text-[#15111f]">{sec.heading}</h2>
                <p className="max-w-[62ch] leading-relaxed text-[#15111f]/85">
                  {sec.body}
                </p>
              </section>
            ))}
          </div>
        </div>
      </main>

      <FooterSection />
      <NewGameModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
