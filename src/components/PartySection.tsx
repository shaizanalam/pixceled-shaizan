"use client";

import React, { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { FIELD_NOTES, PARTY_ORGS } from "@/data/portfolio";
import { FieldNoteAvatar, PartyPixelIcon } from "./PixelArt";

const SLIDE_MS = 6500;

export function PartySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [typedNote, setTypedNote] = useState("");
  const [paused, setPaused] = useState(false);
  const [doneTyping, setDoneTyping] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const inView = useInView(cardRef, { once: true, margin: "-40px" });

  const current = FIELD_NOTES[activeIndex];

  useEffect(() => {
    if (!inView) return;
    let i = 0;
    const text = current.note;
    setTypedNote("");
    setDoneTyping(false);
    const iv = setInterval(() => {
      i += 1;
      setTypedNote(text.slice(0, i));
      if (i >= text.length) {
        setDoneTyping(true);
        clearInterval(iv);
      }
    }, 20);
    return () => clearInterval(iv);
  }, [activeIndex, current.note, inView]);

  useEffect(() => {
    if (!inView || paused) return;
    const timer = setTimeout(() => {
      setActiveIndex((idx) => (idx + 1) % FIELD_NOTES.length);
    }, SLIDE_MS);
    return () => clearTimeout(timer);
  }, [activeIndex, inView, paused]);

  const prev = () =>
    setActiveIndex(
      (idx) => (idx - 1 + FIELD_NOTES.length) % FIELD_NOTES.length
    );
  const next = () =>
    setActiveIndex((idx) => (idx + 1) % FIELD_NOTES.length);

  return (
    <section
      id="party"
      className="scroll-mt-4 section-pt section-pb max-w-[1440px] mx-auto px-4 m:px-8"
    >
      <div className="flex flex-col m:flex-row m:items-end justify-between gap-6 mb-12 m:mb-16">
        <h2 className="text-h2 uppercase text-[#fff7e6]">MY PARTY</h2>
        <p className="text-lead text-[#fff7e6]/80 max-w-[460px]">
          Institutes, student clubs, hardware labs, and production builds I have
          contributed to across Chhattisgarh and online.
        </p>
      </div>

      {/* 4x2 Party / Organization Cards */}
      <div className="grid grid-cols-2 l:grid-cols-4 gap-4 mb-12 m:mb-16">
        {PARTY_ORGS.map((org) => (
          <div
            key={org.id}
            className="h-full bg-[#4b3d6e] px-box-sm [--bw:3px] [--bc:var(--color-paper)] p-4 flex items-center gap-3.5"
          >
            <span className="w-10 h-10 bg-[#fff7e6] px-box-sm [--bw:2px] [--sh:transparent] flex items-center justify-center shrink-0">
              <PartyPixelIcon kind={org.icon} className="w-6 h-6" />
            </span>
            <span className="font-pixel text-[15px] m:text-[16px] text-[#fff7e6] leading-snug">
              {org.name}
            </span>
          </div>
        ))}
      </div>

      {/* Field Notes Carousel */}
      <div
        ref={cardRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <div className="max-w-[960px] mx-auto bg-[#fff7e6] text-[#15111f] px-box p-5 m:p-8 flex flex-col m:flex-row items-start gap-6 m:gap-8">
          <div className="size-28 m:size-40 bg-[#8ed2f2] px-box-sm [--bw:3px] [--sh:transparent] shrink-0 overflow-hidden">
            <FieldNoteAvatar id={current.avatarId} className="w-full h-full" />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="bg-[#f29b38] px-box-sm [--bw:3px] [--sh:transparent] px-2.5 py-0.5 ui-label font-bold text-[#15111f]">
                {current.title}
              </span>
              <span className="text-small text-[#15111f]/70">{current.role}</span>
            </div>

            <blockquote className="grid text-[20px] m:text-[24px] leading-[1.375] text-[#15111f]">
              <span className="col-start-1 row-start-1 invisible" aria-hidden="true">
                {current.note}
              </span>
              <span className="col-start-1 row-start-1">
                {inView ? typedNote : current.note}
                {doneTyping && (
                  <span
                    className="inline-block ml-1.5 text-sm text-[#f29b38] animate-blink-fast"
                    aria-hidden="true"
                  >
                    ▼
                  </span>
                )}
              </span>
            </blockquote>
          </div>
        </div>

        {/* Thumbnails & Navigation */}
        <div className="flex items-center justify-center gap-3 mt-7">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous field note"
            className="btn btn-dark !min-h-12 !px-4"
          >
            <span>◀</span>
          </button>

          {FIELD_NOTES.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div key={item.id} className="flex flex-col items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View note for ${item.title}`}
                  className={`size-12 m:size-14 bg-[#8ed2f2] px-box-sm [--bw:3px] [--bc:var(--color-paper)] [--sh:transparent] overflow-hidden transition-opacity cursor-pointer ${
                    isActive ? "opacity-100" : "opacity-60 hover:opacity-85"
                  }`}
                >
                  <FieldNoteAvatar id={item.avatarId} className="w-full h-full" />
                </button>
                <div className="w-10 h-1 bg-[#fff7e6]/15 overflow-hidden">
                  {isActive && (
                    <div
                      key={`${activeIndex}-${paused ? "p" : "r"}`}
                      className="h-full bg-[#f8cc47] origin-left"
                      style={{
                        animation: paused
                          ? "none"
                          : `slide-progress ${SLIDE_MS}ms linear forwards`,
                      }}
                    />
                  )}
                </div>
              </div>
            );
          })}

          <button
            type="button"
            onClick={next}
            aria-label="Next field note"
            className="btn btn-dark !min-h-12 !px-4"
          >
            <span>▶</span>
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes slide-progress {
          from {
            transform: scaleX(0);
          }
          to {
            transform: scaleX(1);
          }
        }
      `}</style>
    </section>
  );
}
