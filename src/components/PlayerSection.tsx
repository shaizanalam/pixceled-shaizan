"use client";

import React, { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { PLAYER_SKILLS, PLAYER_STATS, PROFILE } from "@/data/portfolio";
import { PixelCoin, ShaizanPortrait } from "./PixelArt";

function OdometerDigit({
  char,
  active,
  delayMs,
}: {
  char: string;
  active: boolean;
  delayMs: number;
}) {
  if (!/^\d$/.test(char)) {
    return <span>{char}</span>;
  }

  const digit = Number(char);
  const stack = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
  const targetIndex = 10 + digit;

  return (
    <span className="inline-block h-[1em] overflow-hidden align-bottom relative">
      <span
        className="flex flex-col transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          transform: active
            ? `translateY(-${(targetIndex / stack.length) * 100}%)`
            : "translateY(0%)",
          transitionDelay: `${delayMs}ms`,
        }}
      >
        {stack.map((num, idx) => (
          <span key={idx} className="h-[1em] leading-[1em] block">
            {num}
          </span>
        ))}
      </span>
    </span>
  );
}

function OdometerNumber({
  target,
  formatComma,
  active,
  baseDelay,
}: {
  target: number;
  formatComma?: boolean;
  active: boolean;
  baseDelay: number;
}) {
  const formatted = formatComma
    ? target.toLocaleString("en-US")
    : String(target);

  return (
    <div className="font-pixel text-[34px] m:text-[40px] font-semibold text-[#15111f] leading-none tracking-tight flex items-baseline">
      {formatted.split("").map((ch, idx) => (
        <OdometerDigit
          key={idx}
          char={ch}
          active={active}
          delayMs={baseDelay + idx * 75}
        />
      ))}
    </div>
  );
}

export function PlayerSection() {
  const skillsRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const skillsInView = useInView(skillsRef, { once: true, margin: "-60px" });
  const statsInView = useInView(statsRef, { once: true, margin: "-40px" });
  const [filledSegments, setFilledSegments] = useState<number[]>(
    PLAYER_SKILLS.map(() => 0)
  );

  useEffect(() => {
    if (!skillsInView) return;
    const targets = PLAYER_SKILLS.map((s) => Math.round((s.value / 100) * 20));
    const timers: Array<ReturnType<typeof setInterval>> = [];

    targets.forEach((targetCount, rowIdx) => {
      let current = 0;
      const delayTimer = setTimeout(() => {
        const iv = setInterval(() => {
          current += 1;
          setFilledSegments((prev) => {
            const next = [...prev];
            next[rowIdx] = Math.min(targetCount, current);
            return next;
          });
          if (current >= targetCount) clearInterval(iv);
        }, 28);
        timers.push(iv);
      }, rowIdx * 90);
      timers.push(delayTimer as unknown as ReturnType<typeof setInterval>);
    });

    return () => {
      timers.forEach((t) => clearInterval(t));
    };
  }, [skillsInView]);

  return (
    <section
      id="player"
      className="scroll-mt-4 section-pt max-w-[1440px] mx-auto px-4 m:px-8 grid grid-cols-1 l:grid-cols-[minmax(0,26rem)_1fr] gap-12 l:gap-20 items-start"
    >
      <aside className="l:sticky l:top-24">
        <div className="bg-[#8ed2f2] px-box p-5">
          <div className="bg-[#fff7e6] px-box-sm [--bw:3px] [--sh:transparent] p-3 mb-5">
            <ShaizanPortrait className="w-full aspect-square" />
          </div>

          <h3 className="text-h3 text-[#15111f] uppercase mb-4">
            {PROFILE.name}
          </h3>

          <dl className="space-y-2.5">
            <div className="flex items-baseline gap-3">
              <dt className="ui-label text-[#15111f]/70 w-16 shrink-0">CLASS</dt>
              <dd className="text-small text-[#15111f]">
                {PROFILE.playerClass}
              </dd>
            </div>
            <div className="flex items-baseline gap-3">
              <dt className="ui-label text-[#15111f]/70 w-16 shrink-0">HOME</dt>
              <dd className="text-small text-[#15111f]">{PROFILE.location}</dd>
            </div>
            <div className="flex items-baseline gap-3">
              <dt className="ui-label text-[#15111f]/70 w-16 shrink-0">SCHOOL</dt>
              <dd className="text-small text-[#15111f]">
                {PROFILE.school}
              </dd>
            </div>
            <div className="flex items-baseline gap-3">
              <dt className="ui-label text-[#15111f]/70 w-16 shrink-0">GUILD</dt>
              <dd className="text-small text-[#15111f]">
                {PROFILE.playerStatus}
              </dd>
            </div>
          </dl>
        </div>
      </aside>

      <div>
        <h2 className="text-h2 uppercase text-[#15111f] mb-6">
          MEET THE PLAYER
        </h2>

        <div className="max-w-[608px] space-y-4 text-lead text-[#15111f]/85 mb-12">
          <p>
            I&apos;m Shaizan Alam (Shaizan), a developer and designer from
            Chhattisgarh, India who loves shipping end-to-end products across
            full-stack web, generative AI, real-time WebRTC, and ESP32 hardware.
          </p>
          <p>
            I&apos;ve built production platforms like Chhattisgarh Coaching
            Institute (CCI) and XPLORA 6.0, prototyped bilingual Hindi/English
            AI assistants like Gillu AI, and lead student tech initiatives as
            President of the Turing Tribe Club at Krishna Public School.
          </p>
        </div>

        <div ref={skillsRef} className="space-y-5 max-w-[640px] mb-12">
          {PLAYER_SKILLS.map((skill, idx) => {
            const filled = filledSegments[idx] ?? 0;
            return (
              <div key={skill.label}>
                <div className="flex items-baseline justify-between mb-1.5">
                  <span className="ui-label text-[#15111f]/75">{skill.label}</span>
                  <span className="ui-label font-bold text-[#15111f]">
                    {skill.value}
                  </span>
                </div>
                <div
                  className="h-5 bg-[#15111f] p-[3px] grid gap-[3px]"
                  style={{ gridTemplateColumns: "repeat(20, minmax(0, 1fr))" }}
                  role="progressbar"
                  aria-valuenow={skill.value}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={skill.label}
                >
                  {Array.from({ length: 20 }).map((_, cellIdx) => (
                    <span
                      key={cellIdx}
                      className="transition-colors duration-100"
                      style={{
                        backgroundColor:
                          cellIdx < filled
                            ? skill.color
                            : "rgba(75, 61, 110, 0.6)",
                      }}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div
          ref={statsRef}
          className="grid grid-cols-2 m:grid-cols-4 gap-4 max-w-[880px]"
        >
          {PLAYER_STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className="bg-[#fff7e6] px-box-sm [--bw:3px] p-4 flex flex-col justify-between min-h-[120px]"
            >
              <PixelCoin className="w-5 h-5 mb-3" />
              <div>
                <OdometerNumber
                  target={stat.target}
                  formatComma={stat.formatComma}
                  active={statsInView}
                  baseDelay={idx * 100}
                />
                <p className="text-caption text-[#15111f]/70 mt-1.5">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
