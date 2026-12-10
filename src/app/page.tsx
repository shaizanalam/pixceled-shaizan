"use client";

import React, { useCallback, useState } from "react";
import { MotionConfig } from "motion/react";
import { Navbar } from "@/components/Navbar";
import { WorldHero } from "@/components/WorldHero";
import { LevelsSection } from "@/components/LevelsSection";
import { PlayerSection } from "@/components/PlayerSection";
import { ShopSection } from "@/components/ShopSection";
import { QuestsSection } from "@/components/QuestsSection";
import { PartySection } from "@/components/PartySection";
import { QuestionsSection } from "@/components/QuestionsSection";
import { ContactSection } from "@/components/ContactSection";
import { FooterSection } from "@/components/FooterSection";
import { NewGameModal } from "@/components/ContactForm";
import { PixelHillDivider } from "@/components/PixelArt";

export default function HomePage() {
  const [coins, setCoins] = useState(0);
  const [contactOpen, setContactOpen] = useState(false);

  const handleCollectCoin = useCallback(() => {
    setCoins((c) => c + 1);
  }, []);

  const openContact = useCallback(() => {
    setContactOpen(true);
  }, []);

  const closeContact = useCallback(() => {
    setContactOpen(false);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col">
        <Navbar coins={coins} onOpenContact={openContact} />

        <main>
          <WorldHero
            onCollectCoin={handleCollectCoin}
            onOpenContact={openContact}
          />

          <LevelsSection />

          <div className="relative bg-[#fff7e6]">
            <PixelHillDivider colorClass="text-paper" />
            <PlayerSection />
            <ShopSection onOpenContact={openContact} />
          </div>

          <div data-header="dark" className="relative bg-[#2a2142]">
            <PixelHillDivider colorClass="text-plum" />
            <QuestsSection />
            <PartySection />
          </div>

          <div className="relative bg-[#fff7e6]">
            <PixelHillDivider colorClass="text-paper" />
            <QuestionsSection />
            <ContactSection />
          </div>
        </main>

        <FooterSection />

        <NewGameModal open={contactOpen} onClose={closeContact} />
      </div>
    </MotionConfig>
  );
}
