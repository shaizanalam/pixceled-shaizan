"use client";

import React, { useEffect, useRef, useState } from "react";
import { QUESTS } from "@/data/portfolio";
import { QuestCheckIcon } from "./PixelArt";

export function QuestsSection() {
  const [doneIds, setDoneIds] = useState<number[]>([1]);
  const itemRefs = useRef<Array<HTMLLIElement | null>>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    itemRefs.current.forEach((el, idx) => {
      if (!el) return;
      const questId = QUESTS[idx].id;
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setDoneIds((prev) =>
                prev.includes(questId) ? prev : [...prev, questId]
              );
            } else if (entry.boundingClientRect.top > window.innerHeight * 0.5) {
              setDoneIds((prev) => prev.filter((id) => id !== questId));
            }
          });
        },
        { rootMargin: "0px 0px -50% 0px", threshold: 0 }
      );
      io.observe(el);
      observers.push(io);
    });

    return () => observers.forEach((io) => io.disconnect());
  }, []);

  const count = doneIds.length;

  return (
    <section
      id="quests"
      className="scroll-mt-4 section-pt max-w-[1440px] mx-auto px-4 m:px-8 grid grid-cols-1 l:grid-cols-[minmax(0,28rem)_1fr] gap-12 l:gap-20 items-start"
    >
      {/* Sticky Left Column */}
      <aside className="l:sticky l:top-24">
        <h2 className="text-h2-side uppercase text-[#fff7e6] mb-5">
          QUEST LOG
        </h2>
        <p className="text-lead text-[#fff7e6]/80 max-w-[360px] mb-8">
          Key milestones across school labs, production EdTech platforms, tech
          fests, and Turing Tribe Club leadership.
        </p>

        <div className="max-w-[360px]">
          <div className="flex items-baseline justify-between mb-2 ui-label">
            <span className="text-[#b9aee6]">PROGRESS</span>
            <span className="text-[#fff7e6]">{count} / 5</span>
          </div>
          <div className="h-6 bg-[#15111f] px-box-sm [--bw:3px] [--bc:var(--color-paper)] [--sh:transparent] p-0.5">
            <div
              className="h-full bg-[#74c48c] transition-all duration-300 ease-out"
              style={{ width: `${(count / 5) * 100}%` }}
            />
          </div>
        </div>
      </aside>

      {/* Right Scroll-Driven Quest List */}
      <ol className="divide-y-[3px] divide-[#fff7e6]/15 border-t-[3px] border-[#fff7e6]/15">
        {QUESTS.map((quest, idx) => {
          const isDone = doneIds.includes(quest.id);
          return (
            <li
              key={quest.id}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              className="py-7 flex items-start justify-between gap-4 m:gap-6"
            >
              <div className="flex items-start gap-4 m:gap-5">
                <span
                  className={`w-9 h-9 px-box-sm [--bw:3px] [--bc:var(--color-paper)] [--sh:transparent] flex items-center justify-center shrink-0 mt-1 transition-colors duration-200 ${
                    isDone
                      ? "bg-[#74c48c] text-[#15111f]"
                      : "bg-[#2a2142] text-transparent"
                  }`}
                  aria-hidden="true"
                >
                  <span
                    className={`transition-all duration-200 ${
                      isDone ? "scale-100 opacity-100" : "scale-50 opacity-0"
                    }`}
                  >
                    <QuestCheckIcon className="w-4 h-3.5" />
                  </span>
                </span>

                <div>
                  {isDone && <span className="sr-only">Done</span>}
                  <span className="ui-label text-[#fff7e6]/60 block mb-1">
                    {quest.tag}
                  </span>
                  <h3
                    className={`text-h3 transition-colors duration-200 ${
                      isDone ? "text-[#74c48c]" : "text-[#fff7e6]"
                    }`}
                  >
                    {quest.title}
                  </h3>
                  <p className="text-body text-[#fff7e6]/75 mt-2 max-w-[54ch]">
                    {quest.description}
                  </p>
                </div>
              </div>

              <span
                className={`font-pixel text-[18px] tracking-wider shrink-0 mt-2 transition-opacity duration-200 ${
                  isDone
                    ? "text-[#f8cc47] opacity-100"
                    : "text-[#f8cc47] opacity-40"
                }`}
              >
                {quest.xp}
              </span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
