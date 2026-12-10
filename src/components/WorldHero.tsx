"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  DESKTOP_COINS,
  HERO_CAM_MAX,
  MOBILE_COINS,
  PROFILE,
  WORLD_WAYPOINTS,
} from "@/data/portfolio";
import { ShaizanPortrait } from "./PixelArt";

function drawCloud(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number
) {
  ctx.fillStyle = "#fff7e6";
  ctx.fillRect(x + 4, y, w - 8, 3);
  ctx.fillRect(x + 2, y + 3, w - 4, 3);
  ctx.fillRect(x, y + 5, w, 3);
  ctx.fillStyle = "#b9aee6";
  ctx.fillRect(x + 1, y + 8, w - 2, 1);
}

function drawHouse(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  roofColor: string
) {
  ctx.fillStyle = roofColor;
  ctx.fillRect(x + 5, y - 10, 6, 2);
  ctx.fillRect(x + 3, y - 8, 10, 2);
  ctx.fillRect(x + 1, y - 6, 14, 3);
  ctx.fillStyle = "#15111f";
  ctx.fillRect(x + 2, y - 3, 12, 11);
  ctx.fillStyle = "#fff7e6";
  ctx.fillRect(x + 3, y - 2, 10, 9);
  ctx.fillStyle = "#6b402f";
  ctx.fillRect(x + 5, y + 2, 3, 5);
  ctx.fillStyle = "#8ed2f2";
  ctx.fillRect(x + 9, y, 2, 2);
}

function drawOrangeTree(ctx: CanvasRenderingContext2D, x: number, y: number) {
  ctx.fillStyle = "#6b402f";
  ctx.fillRect(x + 3, y - 3, 2, 7);
  ctx.fillStyle = "#2f7a5b";
  ctx.fillRect(x + 1, y - 10, 6, 8);
  ctx.fillRect(x, y - 9, 8, 5);
  ctx.fillStyle = "#f29b38";
  ctx.fillRect(x + 2, y - 8, 1, 1);
  ctx.fillRect(x + 5, y - 6, 1, 1);
}

function drawShaizanPixelSprite(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  frame: "stand" | "walk1" | "walk2" | "jump",
  blinking: boolean
) {
  // Curly dark hair
  ctx.fillStyle = "#15111f";
  ctx.fillRect(x + 3, y, 6, 1);
  ctx.fillRect(x + 2, y + 1, 8, 3);
  ctx.fillStyle = "#2a2142";
  ctx.fillRect(x + 4, y + 1, 2, 1);
  ctx.fillRect(x + 7, y + 2, 2, 1);

  // Head
  ctx.fillStyle = "#15111f";
  ctx.fillRect(x + 2, y + 4, 2, 4);
  ctx.fillRect(x + 9, y + 4, 1, 4);
  ctx.fillStyle = "#c98d6c";
  ctx.fillRect(x + 4, y + 4, 5, 4);
  if (!blinking) {
    ctx.fillStyle = "#15111f";
    ctx.fillRect(x + 7, y + 5, 1, 2);
  }
  ctx.fillStyle = "#fff7e6";
  ctx.fillRect(x + 7, y + 7, 2, 1);

  // Navy t-shirt torso
  ctx.fillStyle = "#15111f";
  ctx.fillRect(x + 2, y + 8, 1, 4);
  ctx.fillRect(x + 9, y + 8, 1, 4);
  ctx.fillStyle = "#1e3a5f";
  ctx.fillRect(x + 3, y + 8, 6, 4);
  ctx.fillStyle = "#c98d6c";
  ctx.fillRect(
    frame === "jump" ? x + 8 : frame === "walk1" ? x + 6 : x + 5,
    frame === "jump" ? y + 7 : y + 9,
    2,
    2
  );

  // Legs & white sneakers
  if (frame === "walk1") {
    ctx.fillStyle = "#15111f";
    ctx.fillRect(x + 3, y + 12, 2, 2);
    ctx.fillRect(x + 7, y + 12, 2, 2);
    ctx.fillStyle = "#fff7e6";
    ctx.fillRect(x + 2, y + 14, 3, 2);
    ctx.fillRect(x + 7, y + 14, 3, 2);
  } else if (frame === "walk2") {
    ctx.fillStyle = "#15111f";
    ctx.fillRect(x + 4, y + 12, 4, 2);
    ctx.fillStyle = "#fff7e6";
    ctx.fillRect(x + 4, y + 14, 2, 2);
    ctx.fillRect(x + 6, y + 14, 3, 2);
  } else if (frame === "jump") {
    ctx.fillStyle = "#15111f";
    ctx.fillRect(x + 3, y + 12, 3, 2);
    ctx.fillRect(x + 6, y + 11, 3, 2);
    ctx.fillStyle = "#fff7e6";
    ctx.fillRect(x + 2, y + 14, 3, 1);
    ctx.fillRect(x + 7, y + 13, 3, 1);
  } else {
    ctx.fillStyle = "#15111f";
    ctx.fillRect(x + 3, y + 12, 6, 2);
    ctx.fillStyle = "#fff7e6";
    ctx.fillRect(x + 3, y + 14, 2, 2);
    ctx.fillRect(x + 6, y + 14, 3, 2);
  }
}

export function WorldHero({
  onCollectCoin,
  onOpenContact,
}: {
  onCollectCoin: () => void;
  onOpenContact: () => void;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [cam, setCam] = useState(0);
  const [typedDialogue, setTypedDialogue] = useState("");
  const [coinPops, setCoinPops] = useState<Array<{ id: number; key: number }>>([]);
  const [isMobile, setIsMobile] = useState(false);
  const [scaleP, setScaleP] = useState(4);
  const [canvasW, setCanvasW] = useState(1440);

  const camRef = useRef(0);
  const prevCamRef = useRef(0);
  const walkClockRef = useRef(0);
  const lastMoveTimeRef = useRef(0);
  const collectedDesktopRef = useRef<Set<number>>(new Set());
  const collectedMobileRef = useRef<Set<number>>(new Set());
  const jumpRef = useRef({ active: false, y: 0, vy: 0 });
  const popCounterRef = useRef(0);

  useEffect(() => {
    const check = () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const w = window.innerWidth;
      setIsMobile(w < 810 || reduced);
      setScaleP(w >= 810 ? 4 : 3);
      setCanvasW(w);
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      if (scrollable <= 10) {
        camRef.current = 0;
        setCam(0);
        return;
      }
      const rect = el.getBoundingClientRect();
      const raw = Math.min(1, Math.max(0, -rect.top / scrollable));
      const nextCam = raw * HERO_CAM_MAX;
      if (Math.abs(nextCam - prevCamRef.current) > 0.25) {
        lastMoveTimeRef.current = performance.now();
        walkClockRef.current += Math.abs(nextCam - prevCamRef.current) * 0.14;
      }
      prevCamRef.current = nextCam;
      camRef.current = nextCam;
      setCam(nextCam);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isMobile]);

  const triggerJump = useCallback(() => {
    if (jumpRef.current.active) return;
    jumpRef.current.active = true;
    jumpRef.current.vy = 3.1;
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code !== "Space") return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.bottom > 120 && rect.top < window.innerHeight) {
        e.preventDefault();
        triggerJump();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [triggerJump]);

  useEffect(() => {
    let rafId = 0;
    const render = (now: number) => {
      const canvas = canvasRef.current;
      if (canvas) {
        const vw = canvas.clientWidth || window.innerWidth;
        const vh = canvas.clientHeight || window.innerHeight;
        const p = vw >= 810 ? 4 : 3;
        const lw = Math.max(100, Math.ceil(vw / p));
        const lh = Math.max(160, Math.ceil(vh / p));
        if (canvas.width !== lw || canvas.height !== lh) {
          canvas.width = lw;
          canvas.height = lh;
        }

        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.imageSmoothingEnabled = false;
          const time = now / 1000;
          const autoMode = vw < 810;

          if (jumpRef.current.active) {
            jumpRef.current.y += jumpRef.current.vy;
            jumpRef.current.vy -= 0.19;
            if (jumpRef.current.y <= 0) {
              jumpRef.current.y = 0;
              jumpRef.current.vy = 0;
              jumpRef.current.active = false;
            }
          }

          const activeCam = autoMode ? (time * 32) % 230 : camRef.current;
          const groundStripPx = vw >= 810 ? 160 : 120;
          const groundY = lh - Math.round(groundStripPx / p);
          const playerScreenX = autoMode
            ? Math.round(lw * 0.25)
            : Math.round(lw * 0.26);

          // 1. Sky + Cream Horizon Band with multi-step pixel checkerboard dither
          ctx.fillStyle = "#8ed2f2";
          ctx.fillRect(0, 0, lw, groundY);

          const horizonY = groundY - 46;
          ctx.fillStyle = "#fff7e6";
          ctx.fillRect(0, horizonY, lw, 46);

          for (let x = 0; x < lw; x++) {
            // Sparse top row
            if (x % 4 === 0) ctx.fillRect(x, horizonY - 8, 1, 1);
            if ((x + 2) % 4 === 0) ctx.fillRect(x, horizonY - 6, 1, 1);
            // Mid 50/50 checkerboard
            if (x % 2 === 0) ctx.fillRect(x, horizonY - 4, 1, 1);
            if (x % 2 === 1) ctx.fillRect(x, horizonY - 3, 1, 1);
            // Dense bottom row
            if (x % 4 !== 0) ctx.fillRect(x, horizonY - 1, 1, 1);
          }

          // 2. Sun
          const sunX = lw - (vw >= 810 ? 48 : 30);
          const sunY = vw >= 810 ? 28 : 22;
          ctx.fillStyle = "#fff7e6";
          ctx.fillRect(sunX - 5, sunY - 6, 10, 12);
          ctx.fillRect(sunX - 6, sunY - 4, 12, 8);
          ctx.fillStyle = "#f8cc47";
          ctx.fillRect(sunX - 4, sunY - 4, 8, 8);
          ctx.fillStyle = "#fff7e6";
          ctx.fillRect(sunX - 2, sunY - 2, 2, 2);

          // 3. Clouds
          const cloudOffset = Math.round(activeCam * 0.12 + time * 3);
          for (let i = -1; i < 6; i++) {
            const cx = ((i * 115 - cloudOffset) % (lw + 140)) - 40;
            drawCloud(ctx, Math.round(cx), 22 + (i % 3) * 14, i % 2 === 0 ? 28 : 20);
          }

          // 4. Lavender Mountains (0.15x)
          const mtOffset = Math.round(activeCam * 0.15);
          for (let i = -1; i < Math.ceil(lw / 90) + 3; i++) {
            const mx = i * 90 - (mtOffset % 90);
            ctx.fillStyle = "#b9aee6";
            ctx.beginPath();
            ctx.moveTo(mx, groundY);
            ctx.lineTo(mx + 34, groundY - 38);
            ctx.lineTo(mx + 70, groundY);
            ctx.fill();

            ctx.fillStyle = "#7c6fb3";
            ctx.beginPath();
            ctx.moveTo(mx + 34, groundY - 38);
            ctx.lineTo(mx + 70, groundY);
            ctx.lineTo(mx + 44, groundY);
            ctx.fill();

            ctx.fillStyle = "#b9aee6";
            ctx.beginPath();
            ctx.moveTo(mx + 50, groundY);
            ctx.lineTo(mx + 76, groundY - 26);
            ctx.lineTo(mx + 104, groundY);
            ctx.fill();
          }

          // 5. Rolling Hills + Cottages + Orange Trees (0.4x)
          const hillOffset = Math.round(activeCam * 0.4);
          for (let i = -1; i < Math.ceil(lw / 110) + 3; i++) {
            const hx = i * 110 - (hillOffset % 110);
            ctx.fillStyle = "#74c48c";
            ctx.beginPath();
            ctx.moveTo(hx, groundY);
            ctx.quadraticCurveTo(hx + 28, groundY - 24, hx + 60, groundY - 12);
            ctx.quadraticCurveTo(hx + 88, groundY - 28, hx + 115, groundY);
            ctx.fill();

            ctx.fillStyle = "#2f7a5b";
            ctx.fillRect(hx, groundY - 5, 115, 5);

            drawHouse(ctx, hx + 22, groundY - 11, i % 2 === 0 ? "#e14b3b" : "#f29b38");
            drawOrangeTree(ctx, hx + 68, groundY - 6);
            drawOrangeTree(ctx, hx + 92, groundY - 6);
          }

          // 6. Signpost wooden posts (signboard labels rendered crisply in HTML overlay)
          if (!autoMode) {
            for (const wp of WORLD_WAYPOINTS) {
              const sx = playerScreenX + Math.round(wp.at - activeCam);
              if (sx < -40 || sx > lw + 40) continue;
              ctx.fillStyle = "#15111f";
              ctx.fillRect(sx - 2, groundY - 14, 5, 14);
              ctx.fillStyle = "#6b402f";
              ctx.fillRect(sx - 1, groundY - 14, 3, 14);
            }
          }

          // 7. Coins + Hitbox Collection
          const coinList = autoMode ? MOBILE_COINS : DESKTOP_COINS;
          const collectedSet = autoMode
            ? collectedMobileRef.current
            : collectedDesktopRef.current;

          if (autoMode && activeCam < 3) {
            collectedMobileRef.current.clear();
          }

          for (const coinX of coinList) {
            if (collectedSet.has(coinX)) continue;
            const screenX = autoMode
              ? Math.round(coinX - activeCam + playerScreenX)
              : playerScreenX + Math.round(coinX - activeCam);
            const bobY =
              groundY - 34 + Math.round(1.5 * Math.sin(3 * time + coinX));

            if (
              jumpRef.current.y > 10 &&
              Math.abs(screenX - (playerScreenX + 5)) < 9
            ) {
              collectedSet.add(coinX);
              onCollectCoin();
              const popKey = ++popCounterRef.current;
              setCoinPops((prev) => [...prev, { id: coinX, key: popKey }]);
              setTimeout(() => {
                setCoinPops((prev) => prev.filter((item) => item.key !== popKey));
              }, 600);
              continue;
            }

            if (screenX < -10 || screenX > lw + 10) continue;
            const phase = Math.floor(time * 5 + coinX) % 4;
            ctx.fillStyle = "#15111f";
            if (phase === 2) {
              ctx.fillRect(screenX - 1, bobY - 3, 2, 7);
              ctx.fillStyle = "#f8cc47";
              ctx.fillRect(screenX - 1, bobY - 2, 2, 5);
            } else {
              ctx.fillRect(screenX - 2, bobY - 3, 5, 7);
              ctx.fillRect(screenX - 3, bobY - 2, 7, 5);
              ctx.fillStyle = "#f8cc47";
              ctx.fillRect(screenX - 2, bobY - 2, 5, 5);
              ctx.fillStyle = "#fff7e6";
              ctx.fillRect(screenX - 1, bobY - 1, 1, 2);
            }
          }

          // 8. Shaizan Player Sprite
          const walkingRecently = autoMode || now - lastMoveTimeRef.current < 160;
          const walkTick = autoMode ? time * 7 : walkClockRef.current;
          const playerFrame =
            jumpRef.current.y > 1
              ? "jump"
              : walkingRecently
              ? Math.floor(walkTick) % 2 === 0
                ? "walk1"
                : "walk2"
              : "stand";
          const blinking = !walkingRecently && time % 4 > 3.75;
          const playerY = groundY - 16 - Math.round(jumpRef.current.y);
          drawShaizanPixelSprite(ctx, playerScreenX, playerY, playerFrame, blinking);

          // 9. Foreground Flowers & Grass (1.25x)
          const fgOffset = Math.round(activeCam * 1.25);
          for (let i = -1; i < Math.ceil(lw / 38) + 2; i++) {
            const fx = i * 38 - (fgOffset % 38);
            ctx.fillStyle = "#2f7a5b";
            ctx.fillRect(fx, groundY - 2, 1, 2);
            ctx.fillRect(fx + 2, groundY - 3, 1, 3);
            if (i % 2 === 0) {
              ctx.fillStyle = "#f8cc47";
              ctx.fillRect(fx + 14, groundY - 2, 2, 2);
              ctx.fillStyle = "#fff7e6";
              ctx.fillRect(fx + 26, groundY - 2, 2, 2);
            }
          }
        }
      }
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [onCollectCoin]);

  const activeWaypoint = useMemo(() => {
    if (isMobile || cam < 110) return null;
    let best = null;
    let minDiff = 75;
    for (const wp of WORLD_WAYPOINTS) {
      const diff = Math.abs(wp.at - cam);
      if (diff < minDiff) {
        minDiff = diff;
        best = wp;
      }
    }
    return best;
  }, [cam, isMobile]);

  useEffect(() => {
    if (!activeWaypoint) {
      setTypedDialogue("");
      return;
    }
    let idx = 0;
    const msg = activeWaypoint.dialogue;
    setTypedDialogue("");
    const iv = setInterval(() => {
      idx += 1;
      setTypedDialogue(msg.slice(0, idx));
      if (idx >= msg.length) clearInterval(iv);
    }, 22);
    return () => clearInterval(iv);
  }, [activeWaypoint]);

  const introOpacity = isMobile
    ? 1
    : Math.max(0, Math.min(1, 1 - cam / 110));
  const introShift = isMobile ? 0 : Math.min(60, (cam / 110) * 60);
  const hudOpacity = isMobile
    ? 0
    : Math.max(0, Math.min(1, (cam - 120) / 50));

  const lwApprox = Math.max(100, Math.ceil(canvasW / scaleP));
  const playerLogicalX = Math.round(lwApprox * 0.26);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative h-svh m:motion-safe:h-[380svh] bg-[#2a2142] select-none"
    >
      <div
        onClick={triggerJump}
        className="sticky top-0 h-svh w-full overflow-hidden bg-[#8ed2f2] cursor-pointer"
      >
        <canvas
          ref={canvasRef}
          className="pixelated absolute inset-0 w-full h-full block pointer-events-none"
        />

        {/* Crisp HTML Wooden Signboards synced with canvas post coordinates */}
        {!isMobile && (
          <div
            className="absolute inset-x-0 bottom-[210px] z-10 pointer-events-none"
            aria-hidden="true"
          >
            {WORLD_WAYPOINTS.map((wp) => {
              const leftPx = (playerLogicalX + Math.round(wp.at - cam)) * scaleP;
              if (leftPx < -160 || leftPx > canvasW + 160) return null;
              return (
                <div
                  key={wp.id}
                  className="absolute bottom-0 -translate-x-1/2 bg-[#fff7e6] px-box-sm [--bw:3px] min-w-[116px] text-center"
                  style={{ left: `${leftPx}px` }}
                >
                  <div className="px-3.5 py-1.5 font-pixel text-xs font-semibold tracking-widest text-[#15111f] uppercase">
                    {wp.label}
                  </div>
                  <div className="h-2 bg-[#f29b38] border-t-[3px] border-[#15111f]" />
                </div>
              );
            })}
          </div>
        )}

        <div
          className="hero-ground-strip absolute inset-x-0 bottom-0 h-[120px] m:h-[160px] pointer-events-none"
          aria-hidden="true"
        />

        {/* World 1 Progress HUD */}
        {!isMobile && (
          <div
            className="absolute top-20 m:top-22 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center pointer-events-none"
            style={{
              opacity: hudOpacity,
              transform: `translate(-50%, ${hudOpacity < 1 ? "-8px" : "0px"})`,
            }}
          >
            <span className="ui-label text-[#15111f] mb-3">
              WORLD 1 · SHAIZAN&apos;S PORTFOLIO
            </span>
            <div className="relative w-[min(560px,84vw)] h-5 bg-[#fff7e6] px-box-sm [--bw:3px] [--sh:transparent]">
              <div
                className="h-full bg-[#74c48c]"
                style={{ width: `${Math.min(100, (cam / HERO_CAM_MAX) * 100)}%` }}
              />

              {WORLD_WAYPOINTS.map((wp) => (
                <div
                  key={wp.id}
                  className="absolute top-0 -translate-x-1/2"
                  style={{ left: `${wp.pct}%` }}
                >
                  <div className="w-[3px] h-5 bg-[#15111f]" />
                  <span className="absolute top-[calc(100%+10px)] left-1/2 -translate-x-1/2 font-pixel text-[11px] tracking-wider text-[#15111f] whitespace-nowrap uppercase">
                    {wp.label}
                  </span>
                </div>
              ))}

              <div
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-7 h-7 bg-[#8ed2f2] px-box-sm [--bw:2px] [--sh:transparent] overflow-hidden"
                style={{
                  left: `${Math.min(
                    97,
                    Math.max(3, (cam / HERO_CAM_MAX) * 100)
                  )}%`,
                }}
              >
                <ShaizanPortrait className="w-full h-full" />
              </div>
            </div>
          </div>
        )}

        {/* Main Hero Overlay */}
        <div
          className="relative z-20 max-w-[1440px] mx-auto px-4 m:px-8 pt-20 m:pt-24 flex flex-col items-center text-center"
          style={{
            opacity: introOpacity,
            transform: `translate3d(0, ${-introShift}px, 0)`,
            pointerEvents: introOpacity < 0.15 ? "none" : "auto",
          }}
        >
          <h1
            id="hero-title"
            className="hero-title text-display tracking-[0.01em] text-[#fff7e6] hero-wordmark-shadow uppercase mb-5 m:mb-7"
          >
            <span className="inline-block">Shaizan</span>
          </h1>

          <div className="px-box bg-[#fff7e6] max-w-[590px] px-5 py-4 m:px-7 m:py-5 mb-6">
            <p className="text-lead font-medium text-[#15111f]">
              {PROFILE.heroIntro}
            </p>
          </div>

          <div
            className="flex flex-wrap items-center justify-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <a href="#levels" className="btn">
              <span>Explore builds ▸</span>
            </a>
            <a
              href="#contact"
              data-contact="true"
              onClick={(e) => {
                e.preventDefault();
                onOpenContact();
              }}
              className="btn btn-ghost"
            >
              <span>Connect</span>
            </a>
          </div>
        </div>

        {/* +1 Coin Popups */}
        {coinPops.map((pop) => (
          <span
            key={pop.key}
            className="animate-coin-pop fixed m:absolute left-[26%] bottom-[190px] m:bottom-[230px] z-30 font-pixel text-lg font-bold text-[#f8cc47] drop-shadow-[2px_2px_0_#15111f] pointer-events-none"
          >
            +1
          </span>
        ))}

        {/* RPG Signpost Dialogue Box */}
        {activeWaypoint && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute inset-x-0 bottom-[44px] z-30 px-4 flex justify-center"
          >
            <div className="relative w-[min(640px,100%)] px-box bg-[#fff7e6] px-5 pt-4 pb-5 text-[#15111f]">
              <span className="absolute -top-5 left-4 bg-[#f29b38] px-box-sm [--bw:3px] [--sh:transparent] px-2.5 py-0.5 ui-label font-bold text-[#15111f]">
                {activeWaypoint.label}
              </span>

              <div className="flex items-end justify-between gap-4 pt-1">
                <p className="grid text-body leading-snug flex-1">
                  <span className="col-start-1 row-start-1 invisible" aria-hidden="true">
                    {activeWaypoint.dialogue}
                  </span>
                  <span className="col-start-1 row-start-1">
                    {typedDialogue}
                  </span>
                </p>
                <a
                  href={activeWaypoint.href}
                  className="ui-label text-[#4b3d6e] hover:text-[#e14b3b] flex items-center gap-1 whitespace-nowrap shrink-0"
                >
                  <span>Go there</span>
                  <span className="animate-blink-fast" aria-hidden="true">
                    ▾
                  </span>
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Control Strip */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="absolute inset-x-0 bottom-0 h-8 bg-[#2a2142] text-[#fff7e6]/80 px-4 m:px-8 flex items-center justify-between ui-label text-xs z-20"
        >
          <span className="m:hidden">TAP THE MEADOW TO JUMP</span>
          <span className="hidden m:inline">
            SCROLL TO WALK · SPACE OR CLICK TO JUMP
          </span>
          <a
            href="#levels"
            className="hidden m:inline-flex items-center gap-1 text-[#fff7e6] hover:text-[#f29b38] transition-colors"
          >
            <span>SKIP THE WALK</span>
            <span aria-hidden="true">▾</span>
          </a>
        </div>
      </div>
    </section>
  );
}
