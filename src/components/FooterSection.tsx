"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { HIGH_SCORES, NAV_LINKS, PROFILE } from "@/data/portfolio";
import { CampfireSprite, ShaizanStandingSvg } from "./PixelArt";

const STARS = [
  { left: "10%", top: "18%" },
  { left: "22%", top: "48%" },
  { left: "34%", top: "24%" },
  { left: "44%", top: "62%" },
  { left: "58%", top: "20%" },
  { left: "70%", top: "52%" },
  { left: "81%", top: "28%" },
  { left: "92%", top: "44%" },
];

export function FooterSection() {
  const wordmark = PROFILE.name.toUpperCase();

  return (
    <footer
      data-footer="true"
      data-header="dark"
      className="bg-[#15111f] text-[#fff7e6] overflow-hidden"
    >
      {/* Night Campfire Scene */}
      <div className="relative h-40 m:h-48 overflow-hidden">
        {STARS.map((star, idx) => (
          <span
            key={idx}
            className="size-1 bg-[#b9aee6] absolute animate-blink"
            style={{
              left: star.left,
              top: star.top,
              animationDelay: `${idx * 0.3}s`,
            }}
            aria-hidden="true"
          />
        ))}

        <div className="absolute inset-x-0 bottom-6 flex items-end justify-center gap-3 z-10">
          <ShaizanStandingSvg className="w-9 h-14 translate-y-1" />
          <CampfireSprite />
        </div>

        <div
          className="absolute inset-x-0 bottom-0 h-6 bg-[#2a2142] shadow-[0_-4px_0_#4b3d6e]"
          aria-hidden="true"
        />
      </div>

      {/* Main Footer Columns */}
      <div className="max-w-[1440px] mx-auto px-4 m:px-8 pt-16 m:pt-24">
        <div className="grid grid-cols-1 l:grid-cols-12 gap-12">
          <div className="l:col-span-6">
            <h2 className="text-h2 uppercase text-[#fff7e6] mb-4">
              THANKS FOR
              <br />
              PLAYING
            </h2>
            <p className="text-lead text-[#fff7e6]/75">
              Source &amp; live builds at{" "}
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#fff7e6] underline underline-offset-4 hover:text-[#f29b38] transition-colors"
              >
                github.com/{PROFILE.githubHandle}
              </a>
            </p>
          </div>

          <div className="l:col-span-6 grid grid-cols-2 m:grid-cols-3 gap-8">
            <div>
              <h3 className="ui-label text-[#fff7e6]/60 mb-4">MENU</h3>
              <ul className="space-y-2.5 text-small text-[#fff7e6]/90">
                {NAV_LINKS.map((link) => (
                  <li key={link.id}>
                    <Link
                      href={link.href}
                      className="hover:text-[#f29b38] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="ui-label text-[#fff7e6]/60 mb-4">ELSEWHERE</h3>
              <ul className="space-y-2.5 text-small text-[#fff7e6]/90">
                {[
                  { label: "GitHub", href: PROFILE.githubUrl },
                  { label: "Website", href: PROFILE.website },
                  { label: "XPLORA 6.0", href: "https://techfestkps.com" },
                  {
                    label: "CCI Portal",
                    href: "https://www.chhattisgarhcoachinginstitute.com/",
                  },
                ].map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#f29b38] transition-colors inline-flex items-center gap-1"
                    >
                      <span>{social.label}</span>
                      <span className="text-xs opacity-70" aria-hidden="true">
                        ↗
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="ui-label text-[#fff7e6]/60 mb-4">SMALL PRINT</h3>
              <ul className="space-y-2.5 text-small text-[#fff7e6]/90">
                <li>
                  <Link
                    href="/privacy"
                    className="hover:text-[#f29b38] transition-colors"
                  >
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms"
                    className="hover:text-[#f29b38] transition-colors"
                  >
                    Terms
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* HIGH SCORES */}
        <div className="mt-16">
          <h3 className="ui-label text-[#f29b38] mb-3">HIGH SCORES</h3>
          <ol className="divide-y-[3px] divide-[#fff7e6]/15 border-b-[3px] border-[#fff7e6]/15">
            {HIGH_SCORES.map((row) => (
              <li
                key={row.rank}
                className="py-3 flex flex-wrap items-center justify-between gap-2 font-pixel text-[15px] m:text-[18px] uppercase"
              >
                <div className="flex items-center gap-6 m:gap-10">
                  <span className="text-[#f8cc47] w-9">{row.rank}</span>
                  <span className="text-[#fff7e6]/70">{row.label}</span>
                </div>
                <span className="text-[#fff7e6]">{row.value}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="pt-6 pb-8 flex flex-wrap items-center justify-between gap-4 text-small text-[#fff7e6]/70">
          <span>© 2026 {PROFILE.name}</span>
          <span>Built in {PROFILE.location}</span>
        </div>
      </div>

      {/* Full-width Extruded Wordmark */}
      <p
        className="wordmark mx-auto mt-4 flex max-w-[1440px] justify-between overflow-hidden px-4 m:px-8 pb-3 font-pixel font-normal leading-[0.8] text-[#f29b38] footer-wordmark-shadow uppercase select-none"
        style={{
          fontSize: "calc(min(100vw, 90rem) / 6.75 - 0.5rem)",
        }}
      >
        {wordmark.split("").map((ch, idx) => (
          <motion.span
            key={idx}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-20px" }}
            transition={{ duration: 0.32, delay: idx * 0.055 }}
            className="inline-block"
          >
            {ch === " " ? "\u00A0" : ch}
          </motion.span>
        ))}
      </p>
    </footer>
  );
}
