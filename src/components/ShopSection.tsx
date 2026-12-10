"use client";

import React from "react";
import { motion } from "motion/react";
import { LOADOUT_ITEMS } from "@/data/portfolio";
import { LoadoutPixelEmblem, PixelCoin } from "./PixelArt";

export function ShopSection({
  onOpenContact,
}: {
  onOpenContact: () => void;
}) {
  return (
    <section
      id="shop"
      className="scroll-mt-4 section-py max-w-[1440px] mx-auto px-4 m:px-8"
    >
      <div className="flex flex-col m:flex-row m:items-end justify-between gap-6 mb-12 m:mb-16">
        <h2 className="text-h2 uppercase text-[#15111f]">SKILL LOADOUT</h2>
        <p className="text-lead text-[#15111f]/80 max-w-[460px]">
          Four core craft domains I build across: full-stack web &amp; mobile,
          generative AI assistants, ESP32 hardware, and real-time systems.
        </p>
      </div>

      <div className="grid grid-cols-1 m:grid-cols-2 l:grid-cols-4 gap-6">
        {LOADOUT_ITEMS.map((item, idx) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.32, delay: idx * 0.05 }}
            className="bg-[#f3dfbc] px-box p-5 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="w-[72px] h-[72px] bg-[#fff7e6] px-box-sm [--bw:3px] [--sh:transparent] flex items-center justify-center shrink-0">
                  <LoadoutPixelEmblem kind={item.icon} className="w-10 h-10" />
                </div>
                <div className="text-right">
                  <div className="inline-flex items-center justify-end gap-1.5 font-pixel text-[24px] leading-none font-semibold text-[#15111f]">
                    <PixelCoin className="w-4 h-4" />
                    <span>{item.badge}</span>
                  </div>
                  <p className="text-caption text-[#15111f]/65 leading-tight mt-1">
                    {item.unit}
                  </p>
                </div>
              </div>

              <h3 className="text-h3 text-[#15111f] mt-5 mb-2.5">{item.title}</h3>
              <p className="text-small text-[#15111f]/80 leading-relaxed">
                {item.description}
              </p>
            </div>

            <div className="mt-5">
              <div className="border-t-[2px] border-[#15111f]/12 mb-4" />
              <ul className="space-y-2 text-small text-[#15111f]/85 mb-6">
                {item.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <span className="text-[#f29b38] text-xs mt-1" aria-hidden="true">
                      ▸
                    </span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                data-contact="true"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenContact();
                }}
                className="btn btn-ghost w-[calc(100%-6px)]"
              >
                <span>COLLABORATE ▸</span>
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
