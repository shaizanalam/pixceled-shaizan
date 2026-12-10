"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "@phosphor-icons/react";
import { FAQS } from "@/data/portfolio";

export function QuestionsSection() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="scroll-mt-4 section-py max-w-[1440px] mx-auto px-4 m:px-8 grid grid-cols-1 l:grid-cols-[minmax(0,26rem)_1fr] gap-12 l:gap-20 items-start"
    >
      <aside className="l:sticky l:top-24">
        <h2 className="text-h2-side uppercase text-[#15111f] mb-4">
          QUESTIONS
        </h2>
        <p className="text-lead text-[#15111f]/75 mb-7 max-w-[320px]">
          Quick answers on my stack, live deployments, AI builds, and club work.
          Anything else, just ask.
        </p>
        <a href="#contact" className="btn">
          <span>ASK ME SOMETHING ▸</span>
        </a>
      </aside>

      <div className="bg-[#fff7e6] px-box px-4 py-2 divide-y-[2px] divide-[#15111f]/12">
        {FAQS.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id}>
              <button
                type="button"
                onClick={() => toggle(item.id)}
                aria-expanded={isOpen}
                className="w-full text-left py-5 px-2 flex items-center justify-between gap-4 cursor-pointer"
              >
                <span className="flex items-center gap-3 text-[18px] m:text-[20px] font-semibold text-[#15111f]">
                  {isOpen && (
                    <span className="text-[#f29b38] text-sm" aria-hidden="true">
                      ▶
                    </span>
                  )}
                  <span>{item.question}</span>
                </span>

                <span
                  className={`text-[#15111f]/75 shrink-0 transition-transform duration-200 ${
                    isOpen ? "rotate-45" : "rotate-0"
                  }`}
                  aria-hidden="true"
                >
                  <Plus size={18} weight="bold" />
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    className="overflow-hidden"
                  >
                    <p className="pl-7 pb-6 pr-4 text-body leading-[1.625] text-[#15111f]/80 max-w-[640px]">
                      {item.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
