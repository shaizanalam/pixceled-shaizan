"use client";

import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { CARTRIDGES } from "@/data/portfolio";
import { CartridgeScene } from "./CartridgeArt";

export function LevelsSection() {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const selected = selectedIdx !== null ? CARTRIDGES[selectedIdx] : null;

  const prevCartridge = useCallback(() => {
    setSelectedIdx((idx) =>
      idx === null ? 0 : (idx - 1 + CARTRIDGES.length) % CARTRIDGES.length
    );
  }, []);

  const nextCartridge = useCallback(() => {
    setSelectedIdx((idx) =>
      idx === null ? 0 : (idx + 1) % CARTRIDGES.length
    );
  }, []);

  useEffect(() => {
    if (selectedIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIdx(null);
      if (e.key === "ArrowLeft") prevCartridge();
      if (e.key === "ArrowRight") nextCartridge();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIdx, prevCartridge, nextCartridge]);

  return (
    <section
      id="levels"
      data-header="dark"
      className="scroll-mt-4 bg-[#2a2142] text-[#fff7e6] pt-16 pb-24 m:pt-24 m:pb-40"
    >
      <div className="max-w-[1440px] mx-auto px-4 m:px-8">
        <div className="flex flex-col m:flex-row m:items-end justify-between gap-6 mb-12 m:mb-16">
          <h2 className="text-h2 uppercase text-[#fff7e6]">CHOOSE A LEVEL</h2>
          <p className="text-lead text-[#fff7e6]/80 max-w-[480px]">
            Six builds I engineered, designed, and shipped across full-stack
            web, generative AI, and ESP32 IoT. Pick a cartridge to open the box.
          </p>
        </div>

        <div className="grid grid-cols-1 m:grid-cols-2 l:grid-cols-3 gap-x-8 gap-y-14">
          {CARTRIDGES.map((cart, index) => (
            <motion.div
              key={cart.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.32, delay: index * 0.04 }}
            >
              <button
                type="button"
                onClick={() => setSelectedIdx(index)}
                className="w-full text-left group cursor-pointer focus:outline-none"
              >
                <div
                  className="px-box p-4 pt-9 m:p-5 m:pt-10 transition-transform duration-150 group-hover:-translate-y-1.5"
                  style={{ backgroundColor: cart.shellColor }}
                >
                  <div className="flex items-center justify-between -mt-5 mb-3">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span
                          key={i}
                          className="h-3 w-1.5 bg-[#15111f]/25 inline-block"
                        />
                      ))}
                    </div>
                    <span className="font-pixel text-xs text-[#15111f]/75 tracking-wider">
                      {cart.number}
                    </span>
                  </div>

                  <div className="bg-[#fff7e6] px-box-sm [--bw:3px] [--sh:transparent] p-2">
                    <div className="relative bg-[#15111f] p-1 overflow-hidden">
                      <CartridgeScene id={cart.id} />
                      <div className="absolute inset-0 bg-[#15111f]/55 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="bg-[#f29b38] text-[#15111f] px-box-sm [--bw:3px] [--sh:transparent] px-3 py-1 ui-label font-bold">
                          ▶ Inspect
                        </span>
                      </div>
                    </div>

                    <div className="flex items-baseline justify-between gap-2 pt-2.5 px-0.5">
                      <span className="font-pixel text-[18px] m:text-[20px] font-semibold text-[#15111f]">
                        {cart.title}
                      </span>
                      <span className="font-pixel text-xs text-[#15111f]/60 shrink-0">
                        {cart.year}
                      </span>
                    </div>
                  </div>

                  <div
                    className="mt-3 mx-6 bg-[#15111f]/25 px-3 py-1.5 flex items-center justify-between gap-1.5"
                    aria-hidden="true"
                  >
                    {Array.from({ length: 9 }).map((_, i) => (
                      <span key={i} className="h-2.5 w-1 bg-[#f8cc47]/70" />
                    ))}
                  </div>
                </div>

                <p className="mt-3.5 text-small text-[#fff7e6]/75">
                  <span className="font-medium text-[#fff7e6]">{cart.genre}</span>{" "}
                  · {cart.role}
                </p>
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            key="cartridge-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIdx(null)}
            className="fixed inset-0 z-50 bg-[#15111f]/80 backdrop-blur-[2px] flex items-center justify-center p-4"
          >
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="game-box w-[min(68rem,calc(100vw-2rem))] max-h-[92vh] overflow-y-auto px-box p-4 m:p-6 text-[#15111f]"
              style={{ backgroundColor: selected.shellColor }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="level-title"
            >
              <div className="bg-[#fff7e6] px-box-sm [--bw:3px] [--sh:transparent] p-5 m:p-7 grid grid-cols-1 m:grid-cols-[1.15fr_1fr] gap-6 m:gap-8">
                <div className="space-y-4">
                  <div className="bg-[#15111f] p-1">
                    <CartridgeScene id={selected.id} />
                  </div>
                  <span className="ui-label text-[#15111f]/65 block">
                    {selected.genre}
                  </span>
                  <p className="text-body leading-relaxed text-[#15111f]/85">
                    {selected.body}
                  </p>
                </div>

                <div className="flex flex-col justify-between gap-6">
                  <div>
                    <h3
                      id="level-title"
                      className="font-pixel font-semibold text-[clamp(2.25rem,1.4rem+2.4vw,3.75rem)] leading-[0.92] text-[#15111f] mb-4"
                    >
                      {selected.title}
                    </h3>
                    <p className="text-lead font-medium text-[#15111f]/85 mb-6">
                      {selected.tagline}
                    </p>

                    <dl className="grid grid-cols-2 gap-4 border-y-[3px] border-[#15111f] py-4">
                      <div>
                        <dt className="ui-label text-[#15111f]/60 mb-1">Role</dt>
                        <dd className="text-small font-medium">{selected.role}</dd>
                      </div>
                      <div>
                        <dt className="ui-label text-[#15111f]/60 mb-1">Stack</dt>
                        <dd className="text-small font-medium">
                          {selected.platform}
                        </dd>
                      </div>
                      <div>
                        <dt className="ui-label text-[#15111f]/60 mb-1">Status</dt>
                        <dd className="text-small font-medium">{selected.year}</dd>
                      </div>
                      <div>
                        <dt className="ui-label text-[#15111f]/60 mb-1">Context</dt>
                        <dd className="text-small font-medium">{selected.team}</dd>
                      </div>
                    </dl>
                  </div>

                  <div className="space-y-3 pt-2">
                    {(selected.liveUrl || selected.sourceUrl) && (
                      <div className="flex flex-wrap gap-2">
                        {selected.liveUrl && (
                          <a
                            href={selected.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn !min-h-11 flex-1"
                          >
                            <span>{selected.liveLabel ?? "Visit site"}</span>
                            <ArrowUpRight size={15} weight="bold" />
                          </a>
                        )}
                        {selected.sourceUrl && (
                          <a
                            href={selected.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-ghost !min-h-11 flex-1"
                          >
                            <span>Source</span>
                            <ArrowUpRight size={15} weight="bold" />
                          </a>
                        )}
                      </div>
                    )}

                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={prevCartridge}
                          aria-label="Previous cartridge"
                          className="btn btn-ghost !min-h-11 !px-4"
                        >
                          <span>◀</span>
                        </button>
                        <button
                          type="button"
                          onClick={nextCartridge}
                          aria-label="Next cartridge"
                          className="btn btn-ghost !min-h-11 !px-4"
                        >
                          <span>▶</span>
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedIdx(null)}
                        className="btn btn-dark !min-h-11"
                      >
                        <span>Close</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
