"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { NAV_LINKS, PROFILE } from "@/data/portfolio";
import { PixelCoin, ShaizanPortrait } from "./PixelArt";

export function Navbar({
  coins,
  onOpenContact,
  forceDarkHeader = false,
}: {
  coins?: number;
  onOpenContact: () => void;
  forceDarkHeader?: boolean;
}) {
  const [visible, setVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(forceDarkHeader);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [coinPop, setCoinPop] = useState(false);
  const lastScrollY = useRef(0);
  const prevCoins = useRef(coins ?? 0);

  useEffect(() => {
    if (typeof coins === "number" && coins !== prevCoins.current) {
      prevCoins.current = coins;
      setCoinPop(true);
      const t = setTimeout(() => setCoinPop(false), 320);
      return () => clearTimeout(t);
    }
  }, [coins]);

  useEffect(() => {
    const update = () => {
      const y = window.scrollY;
      const delta = y - lastScrollY.current;
      setScrolled(y > 8);

      const footerEl = document.querySelector("[data-footer]");
      const footerHigh =
        footerEl && footerEl.getBoundingClientRect().top < 0.4 * window.innerHeight;

      if (mobileOpen) {
        setVisible(true);
      } else if (footerHigh) {
        setVisible(false);
      } else if (y <= 160) {
        setVisible(true);
      } else if (delta > 6) {
        setVisible(false);
      } else if (delta < -6) {
        setVisible(true);
      }
      lastScrollY.current = y;

      if (forceDarkHeader) {
        setIsDark(true);
        return;
      }

      const darkSections = document.querySelectorAll("[data-header='dark']");
      let darkHit = false;
      darkSections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= 36 && rect.bottom > 36) {
          darkHit = true;
        }
      });
      setIsDark(darkHit);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [forceDarkHeader, mobileOpen]);

  const headerClasses = mobileOpen
    ? "bg-[#fff7e6]/95 backdrop-blur-md text-[#15111f] shadow-[0_3px_0_rgb(21_17_31/0.12)]"
    : isDark
    ? scrolled
      ? "bg-[#2a2142]/45 backdrop-blur-md text-[#fff7e6] shadow-[0_3px_0_rgb(255_247_230/0.08)]"
      : "bg-transparent text-[#fff7e6]"
    : scrolled
    ? "bg-[#fff7e6]/45 backdrop-blur-md text-[#15111f] shadow-[0_3px_0_rgb(21_17_31/0.12)]"
    : "bg-transparent text-[#15111f]";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 ${headerClasses} ${
        visible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 m:px-8 h-16 m:h-20 flex l:grid l:grid-cols-[1fr_auto_1fr] items-center justify-between gap-4">
        <Link href="/#top" className="flex items-center gap-3 group shrink-0">
          <span
            className={`w-9 h-9 bg-[#8ed2f2] px-box-sm [--bw:2px] [--sh:transparent] overflow-hidden block ${
              isDark && !mobileOpen ? "[--bc:var(--color-paper)]" : ""
            }`}
          >
            <ShaizanPortrait className="w-full h-full" />
          </span>
          <span className="font-pixel text-[18px] tracking-[0.04em] uppercase font-medium">
            {PROFILE.name}
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden l:flex items-center gap-1"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.id}
              href={link.href}
              className="group ui-label px-3 py-2 flex items-center gap-1.5 transition-colors hover:text-[#f29b38]"
            >
              <span
                className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 text-[#f29b38] transition-all text-xs"
                aria-hidden="true"
              >
                ▸
              </span>
              <span>{link.label}</span>
            </Link>
          ))}
        </nav>

        <div className="flex items-center justify-end gap-3 m:gap-4 shrink-0">
          {typeof coins === "number" && (
            <div
              className={`hidden l:flex items-center gap-2 font-pixel text-base tabular-nums transition-transform duration-150 ${
                coinPop ? "scale-125 text-[#f8cc47]" : "scale-100"
              }`}
              title="Coins collected in World 1"
            >
              <PixelCoin className="w-5 h-5" />
              <span>× {String(coins).padStart(2, "0")}</span>
            </div>
          )}

          <a
            href="#contact"
            data-contact="true"
            onClick={(e) => {
              e.preventDefault();
              setMobileOpen(false);
              onOpenContact();
            }}
            className={`btn !min-h-10 m:!min-h-11 !px-4 m:!px-5 ${
              isDark && !mobileOpen ? "[--bc:var(--color-paper)]" : ""
            }`}
          >
            <span>Connect</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="phone-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className={`l:hidden w-10 h-10 px-box-sm [--bw:3px] [--sh:transparent] flex flex-col items-center justify-center gap-1.5 cursor-pointer ${
              isDark && !mobileOpen
                ? "bg-[#2a2142] [--bc:var(--color-paper)] text-[#fff7e6]"
                : "bg-[#fff7e6] text-[#15111f]"
            }`}
          >
            <span
              className={`w-4 h-[2.5px] bg-current transition-transform duration-200 ${
                mobileOpen ? "translate-y-[4px] rotate-45" : ""
              }`}
            />
            <span
              className={`w-4 h-[2.5px] bg-current transition-transform duration-200 ${
                mobileOpen ? "-translate-y-[4px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="phone-menu"
          aria-label="Mobile navigation"
          className="l:hidden overflow-hidden border-t-[3px] border-[#15111f]/10 px-4 py-6 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.id}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="font-pixel text-[32px] leading-[48px] uppercase text-[#15111f] flex items-center gap-3 py-1 hover:text-[#f29b38]"
            >
              <span className="text-[#f29b38] text-xl" aria-hidden="true">
                ▸
              </span>
              <span>{link.label}</span>
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
