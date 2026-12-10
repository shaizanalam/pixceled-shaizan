"use client";

import React, { useId } from "react";
import type { PartyIconKind } from "@/data/portfolio";

export function ShaizanPortrait({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={`pixelated ${className}`}
      aria-label="Shaizan Alam pixel portrait"
    >
      <rect width="16" height="16" fill="#8ed2f2" />
      <rect x="4" y="1" width="8" height="1" fill="#15111f" />
      <rect x="3" y="2" width="10" height="2" fill="#15111f" />
      <rect x="5" y="2" width="2" height="1" fill="#2a2142" />
      <rect x="8" y="2" width="3" height="1" fill="#2a2142" />
      <rect x="3" y="4" width="10" height="2" fill="#15111f" />
      <rect x="4" y="4" width="3" height="1" fill="#2a2142" />
      <rect x="9" y="4" width="2" height="1" fill="#2a2142" />
      <rect x="3" y="5" width="1" height="4" fill="#15111f" />
      <rect x="4" y="5" width="2" height="1" fill="#15111f" />
      <rect x="10" y="5" width="2" height="1" fill="#15111f" />
      <rect x="12" y="5" width="1" height="4" fill="#15111f" />
      <rect x="4" y="6" width="8" height="5" fill="#c98d6c" />
      <rect x="6" y="5" width="4" height="1" fill="#c98d6c" />
      <rect x="2" y="8" width="1" height="1" fill="#15111f" />
      <rect x="3" y="8" width="1" height="2" fill="#b87b5b" />
      <rect x="12" y="8" width="1" height="2" fill="#b87b5b" />
      <rect x="13" y="8" width="1" height="1" fill="#15111f" />
      <rect x="5" y="7" width="2" height="1" fill="#15111f" />
      <rect x="9" y="7" width="2" height="1" fill="#15111f" />
      <rect x="6" y="8" width="1" height="1" fill="#15111f" />
      <rect x="9" y="8" width="1" height="1" fill="#15111f" />
      <rect x="6" y="10" width="4" height="1" fill="#fff7e6" />
      <rect x="5" y="10" width="1" height="1" fill="#8b5a42" />
      <rect x="10" y="10" width="1" height="1" fill="#8b5a42" />
      <rect x="4" y="11" width="1" height="1" fill="#15111f" />
      <rect x="5" y="11" width="6" height="1" fill="#b87b5b" />
      <rect x="11" y="11" width="1" height="1" fill="#15111f" />
      <rect x="7" y="12" width="2" height="1" fill="#c98d6c" />
      <rect x="2" y="12" width="1" height="1" fill="#15111f" />
      <rect x="3" y="12" width="4" height="1" fill="#1e3a5f" />
      <rect x="9" y="12" width="4" height="1" fill="#1e3a5f" />
      <rect x="13" y="12" width="1" height="1" fill="#15111f" />
      <rect x="1" y="13" width="1" height="3" fill="#15111f" />
      <rect x="2" y="13" width="12" height="3" fill="#1e3a5f" />
      <rect x="14" y="13" width="1" height="3" fill="#15111f" />
      <rect x="10" y="14" width="2" height="1" fill="#fff7e6" />
    </svg>
  );
}

export function ShaizanStandingSvg({ className = "w-9 h-14" }: { className?: string }) {
  return (
    <div className={`relative ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 12 19"
        shapeRendering="crispEdges"
        className="pixelated w-full h-full block"
      >
        <rect x="3" y="1" width="6" height="1" fill="#15111f" />
        <rect x="2" y="2" width="8" height="2" fill="#15111f" />
        <rect x="4" y="2" width="2" height="1" fill="#2a2142" />
        <rect x="7" y="3" width="2" height="1" fill="#2a2142" />
        <rect x="2" y="4" width="8" height="1" fill="#15111f" />
        <rect x="2" y="5" width="1" height="4" fill="#15111f" />
        <rect x="3" y="5" width="1" height="3" fill="#15111f" />
        <rect x="4" y="5" width="5" height="4" fill="#c98d6c" />
        <rect x="9" y="5" width="1" height="4" fill="#15111f" />
        <rect x="7" y="6" width="1" height="2" fill="#15111f" />
        <rect x="7" y="8" width="2" height="1" fill="#fff7e6" />
        <rect x="2" y="9" width="1" height="5" fill="#15111f" />
        <rect x="3" y="9" width="6" height="5" fill="#1e3a5f" />
        <rect x="9" y="9" width="1" height="5" fill="#15111f" />
        <rect x="5" y="10" width="2" height="3" fill="#c98d6c" />
        <rect x="3" y="14" width="6" height="2" fill="#15111f" />
        <rect x="3" y="16" width="2" height="2" fill="#fff7e6" />
        <rect x="7" y="16" width="2" height="2" fill="#fff7e6" />
      </svg>
      <svg
        viewBox="0 0 12 19"
        shapeRendering="crispEdges"
        className="pixelated w-full h-full block absolute inset-0"
        style={{ animation: "blink-once 4s steps(1) infinite" }}
      >
        <rect x="7" y="6" width="1" height="2" fill="#c98d6c" />
      </svg>
    </div>
  );
}

export function PixelCoin({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 8 8"
      shapeRendering="crispEdges"
      className={`pixelated ${className}`}
      aria-hidden="true"
    >
      <rect x="2" y="0" width="4" height="1" fill="#15111f" />
      <rect x="1" y="1" width="6" height="1" fill="#15111f" />
      <rect x="0" y="2" width="8" height="4" fill="#15111f" />
      <rect x="1" y="6" width="6" height="1" fill="#15111f" />
      <rect x="2" y="7" width="4" height="1" fill="#15111f" />
      <rect x="2" y="1" width="4" height="6" fill="#f8cc47" />
      <rect x="1" y="2" width="6" height="4" fill="#f8cc47" />
      <rect x="4" y="2" width="2" height="4" fill="#f29b38" />
      <rect x="2" y="2" width="1" height="2" fill="#fff7e6" />
    </svg>
  );
}

export function QuestCheckIcon({ className = "w-4 h-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 7 6"
      shapeRendering="crispEdges"
      className={`pixelated ${className}`}
      aria-hidden="true"
    >
      <rect x="6" y="0" width="1" height="1" fill="currentColor" />
      <rect x="5" y="1" width="1" height="1" fill="currentColor" />
      <rect x="4" y="2" width="1" height="1" fill="currentColor" />
      <rect x="0" y="3" width="1" height="1" fill="currentColor" />
      <rect x="3" y="3" width="1" height="1" fill="currentColor" />
      <rect x="1" y="4" width="1" height="1" fill="currentColor" />
      <rect x="2" y="4" width="1" height="1" fill="currentColor" />
      <rect x="2" y="5" width="1" height="1" fill="currentColor" />
    </svg>
  );
}

export function LoadoutPixelEmblem({
  kind,
  className = "w-10 h-10",
}: {
  kind: "web" | "ai" | "iot" | "rtc";
  className?: string;
}) {
  if (kind === "web") {
    return (
      <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={`pixelated ${className}`}>
        <rect x="1" y="2" width="14" height="11" fill="#15111f" />
        <rect x="2" y="3" width="12" height="2" fill="#f29b38" />
        <rect x="3" y="3" width="1" height="1" fill="#e14b3b" />
        <rect x="5" y="3" width="1" height="1" fill="#fff7e6" />
        <rect x="2" y="5" width="12" height="7" fill="#fff7e6" />
        <rect x="4" y="7" width="3" height="1" fill="#2e6fa3" />
        <rect x="4" y="9" width="5" height="1" fill="#74c48c" />
        <rect x="10" y="7" width="2" height="3" fill="#b9aee6" />
        <rect x="5" y="13" width="6" height="1" fill="#15111f" />
      </svg>
    );
  }
  if (kind === "ai") {
    return (
      <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={`pixelated ${className}`}>
        <rect x="5" y="2" width="6" height="8" fill="#15111f" />
        <rect x="6" y="3" width="4" height="6" fill="#b9aee6" />
        <rect x="7" y="4" width="2" height="2" fill="#fff7e6" />
        <rect x="3" y="7" width="1" height="3" fill="#15111f" />
        <rect x="12" y="7" width="1" height="3" fill="#15111f" />
        <rect x="4" y="10" width="8" height="1" fill="#15111f" />
        <rect x="7" y="11" width="2" height="2" fill="#15111f" />
        <rect x="5" y="13" width="6" height="1" fill="#15111f" />
        <rect x="2" y="3" width="1" height="1" fill="#f29b38" />
        <rect x="13" y="4" width="1" height="1" fill="#74c48c" />
      </svg>
    );
  }
  if (kind === "iot") {
    return (
      <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={`pixelated ${className}`}>
        <rect x="4" y="1" width="1" height="2" fill="#f29b38" />
        <rect x="7" y="1" width="2" height="2" fill="#f29b38" />
        <rect x="11" y="1" width="1" height="2" fill="#f29b38" />
        <rect x="4" y="13" width="1" height="2" fill="#f29b38" />
        <rect x="7" y="13" width="2" height="2" fill="#f29b38" />
        <rect x="11" y="13" width="1" height="2" fill="#f29b38" />
        <rect x="1" y="5" width="2" height="1" fill="#f29b38" />
        <rect x="1" y="10" width="2" height="1" fill="#f29b38" />
        <rect x="13" y="5" width="2" height="1" fill="#f29b38" />
        <rect x="13" y="10" width="2" height="1" fill="#f29b38" />
        <rect x="3" y="3" width="10" height="10" fill="#15111f" />
        <rect x="4" y="4" width="8" height="8" fill="#2f7a5b" />
        <rect x="6" y="6" width="4" height="4" fill="#15111f" />
        <rect x="7" y="7" width="2" height="2" fill="#74c48c" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={`pixelated ${className}`}>
      <rect x="2" y="3" width="12" height="10" fill="#15111f" />
      <rect x="3" y="4" width="5" height="6" fill="#8ed2f2" />
      <rect x="9" y="4" width="4" height="6" fill="#b9aee6" />
      <rect x="5" y="6" width="1" height="2" fill="#15111f" />
      <rect x="10" y="6" width="2" height="2" fill="#15111f" />
      <rect x="3" y="11" width="3" height="1" fill="#74c48c" />
      <rect x="7" y="11" width="2" height="1" fill="#e14b3b" />
      <rect x="10" y="11" width="3" height="1" fill="#f8cc47" />
    </svg>
  );
}

export function PartyPixelIcon({
  kind,
  className = "w-6 h-6",
}: {
  kind: PartyIconKind;
  className?: string;
}) {
  switch (kind) {
    case "cci":
      return (
        <svg viewBox="0 0 10 10" shapeRendering="crispEdges" className={`pixelated ${className}`}>
          <rect x="3" y="0" width="4" height="3" fill="#2f7a5b" />
          <rect x="2" y="1" width="6" height="3" fill="#74c48c" />
          <rect x="4" y="4" width="2" height="3" fill="#2e6fa3" />
          <rect x="1" y="7" width="8" height="3" fill="#1e3a5f" />
          <rect x="2" y="7" width="6" height="2" fill="#8ed2f2" />
        </svg>
      );
    case "xplora":
      return (
        <svg viewBox="0 0 10 10" shapeRendering="crispEdges" className={`pixelated ${className}`}>
          <rect x="0" y="0" width="10" height="10" fill="#15111f" />
          <rect x="1" y="1" width="2" height="2" fill="#e14b3b" />
          <rect x="7" y="1" width="2" height="2" fill="#8ed2f2" />
          <rect x="3" y="3" width="4" height="4" fill="#fff7e6" />
          <rect x="1" y="7" width="2" height="2" fill="#8ed2f2" />
          <rect x="7" y="7" width="2" height="2" fill="#e14b3b" />
        </svg>
      );
    case "tribe":
      return (
        <svg viewBox="0 0 10 10" shapeRendering="crispEdges" className={`pixelated ${className}`}>
          <rect x="0" y="0" width="10" height="10" fill="#15111f" />
          <rect x="1" y="1" width="4" height="2" fill="#fff7e6" />
          <rect x="5" y="1" width="4" height="2" fill="#f29b38" />
          <rect x="3" y="3" width="2" height="6" fill="#fff7e6" />
          <rect x="5" y="3" width="2" height="6" fill="#f29b38" />
        </svg>
      );
    case "kps":
      return (
        <svg viewBox="0 0 10 10" shapeRendering="crispEdges" className={`pixelated ${className}`}>
          <rect x="1" y="0" width="8" height="8" fill="#15111f" />
          <rect x="2" y="1" width="6" height="6" fill="#fff7e6" />
          <rect x="3" y="2" width="4" height="4" fill="#f29b38" />
          <rect x="3" y="8" width="4" height="2" fill="#15111f" />
        </svg>
      );
    case "gillu":
      return (
        <svg viewBox="0 0 10 10" shapeRendering="crispEdges" className={`pixelated ${className}`}>
          <rect x="0" y="0" width="10" height="10" fill="#15111f" />
          <rect x="2" y="2" width="6" height="6" fill="#4b3d6e" />
          <rect x="3" y="4" width="1" height="2" fill="#8ed2f2" />
          <rect x="6" y="4" width="1" height="2" fill="#8ed2f2" />
        </svg>
      );
    case "webrtc":
      return (
        <svg viewBox="0 0 10 10" shapeRendering="crispEdges" className={`pixelated ${className}`}>
          <rect x="0" y="1" width="4" height="8" fill="#2e6fa3" />
          <rect x="6" y="1" width="4" height="8" fill="#2f7a5b" />
          <rect x="4" y="4" width="2" height="2" fill="#f8cc47" />
        </svg>
      );
    case "ctf":
      return (
        <svg viewBox="0 0 10 10" shapeRendering="crispEdges" className={`pixelated ${className}`}>
          <rect x="3" y="0" width="4" height="4" fill="#15111f" />
          <rect x="4" y="1" width="2" height="3" fill="#fff7e6" />
          <rect x="1" y="4" width="8" height="6" fill="#15111f" />
          <rect x="4" y="6" width="2" height="2" fill="#74c48c" />
        </svg>
      );
    case "iot":
      return (
        <svg viewBox="0 0 10 10" shapeRendering="crispEdges" className={`pixelated ${className}`}>
          <rect x="2" y="2" width="6" height="6" fill="#2f7a5b" />
          <rect x="4" y="4" width="2" height="2" fill="#f8cc47" />
          <rect x="4" y="0" width="2" height="2" fill="#f29b38" />
          <rect x="4" y="8" width="2" height="2" fill="#f29b38" />
          <rect x="0" y="4" width="2" height="2" fill="#f29b38" />
          <rect x="8" y="4" width="2" height="2" fill="#f29b38" />
        </svg>
      );
  }
}

export function FieldNoteAvatar({
  id,
  className = "w-full h-full",
}: {
  id: "xplora" | "cci" | "gillu" | "hardware";
  className?: string;
}) {
  if (id === "xplora") {
    return (
      <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={`pixelated ${className}`}>
        <rect width="16" height="16" fill="#15111f" />
        <rect x="2" y="2" width="3" height="3" fill="#e14b3b" />
        <rect x="11" y="2" width="3" height="3" fill="#8ed2f2" />
        <rect x="4" y="4" width="8" height="8" fill="#2a2142" />
        <rect x="5" y="5" width="2" height="2" fill="#fff7e6" />
        <rect x="9" y="5" width="2" height="2" fill="#fff7e6" />
        <rect x="7" y="7" width="2" height="2" fill="#e14b3b" />
        <rect x="5" y="9" width="2" height="2" fill="#fff7e6" />
        <rect x="9" y="9" width="2" height="2" fill="#fff7e6" />
        <rect x="2" y="11" width="3" height="3" fill="#8ed2f2" />
        <rect x="11" y="11" width="3" height="3" fill="#e14b3b" />
      </svg>
    );
  }
  if (id === "cci") {
    return (
      <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={`pixelated ${className}`}>
        <rect width="16" height="16" fill="#fff7e6" />
        <rect x="5" y="2" width="6" height="4" fill="#2f7a5b" />
        <rect x="4" y="3" width="8" height="4" fill="#74c48c" />
        <rect x="7" y="7" width="2" height="3" fill="#2e6fa3" />
        <rect x="3" y="10" width="10" height="4" fill="#1e3a5f" />
        <rect x="4" y="11" width="3" height="2" fill="#fff7e6" />
        <rect x="9" y="11" width="3" height="2" fill="#fff7e6" />
      </svg>
    );
  }
  if (id === "gillu") {
    return (
      <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={`pixelated ${className}`}>
        <rect width="16" height="16" fill="#15111f" />
        <rect x="3" y="3" width="10" height="10" fill="#4b3d6e" />
        <rect x="4" y="4" width="8" height="8" fill="#7c6fb3" />
        <rect x="5" y="7" width="2" height="3" fill="#8ed2f2" />
        <rect x="9" y="7" width="2" height="3" fill="#8ed2f2" />
        <rect x="6" y="7" width="1" height="1" fill="#fff7e6" />
        <rect x="10" y="7" width="1" height="1" fill="#fff7e6" />
        <rect x="2" y="2" width="1" height="1" fill="#b9aee6" />
        <rect x="13" y="12" width="1" height="1" fill="#74c48c" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={`pixelated ${className}`}>
      <rect width="16" height="16" fill="#2a2142" />
      <rect x="5" y="1" width="2" height="2" fill="#f8cc47" />
      <rect x="9" y="1" width="2" height="2" fill="#f8cc47" />
      <rect x="5" y="13" width="2" height="2" fill="#f8cc47" />
      <rect x="9" y="13" width="2" height="2" fill="#f8cc47" />
      <rect x="3" y="3" width="10" height="10" fill="#15111f" />
      <rect x="4" y="4" width="8" height="8" fill="#2f7a5b" />
      <rect x="6" y="6" width="4" height="4" fill="#15111f" />
      <rect x="7" y="7" width="2" height="2" fill="#74c48c" />
      <rect x="10" y="4" width="1" height="1" fill="#8ed2f2" />
    </svg>
  );
}

export function PixelHillDivider({
  colorClass = "text-paper",
}: {
  colorClass?: string;
}) {
  const uid = useId().replace(/:/g, "");
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 -top-8 block h-8 w-full fill-current ${colorClass}`}
      shapeRendering="crispEdges"
    >
      <defs>
        <pattern
          id={`hill-${uid}`}
          width="128"
          height="32"
          patternUnits="userSpaceOnUse"
        >
          <path
            transform="scale(4)"
            d="M0 3h1v5h-1zM1 3h1v5h-1zM2 2h1v6h-1zM3 2h1v6h-1zM4 1h1v7h-1zM5 1h1v7h-1zM6 1h1v7h-1zM7 2h1v6h-1zM8 2h1v6h-1zM9 3h1v5h-1zM10 4h1v4h-1zM11 4h1v4h-1zM12 5h1v3h-1zM13 5h1v3h-1zM14 5h1v3h-1zM15 4h1v4h-1zM16 3h1v5h-1zM17 3h1v5h-1zM18 2h1v6h-1zM19 1h1v7h-1zM20 0h1v8h-1zM21 0h1v8h-1zM22 1h1v7h-1zM23 2h1v6h-1zM24 3h1v5h-1zM25 3h1v5h-1zM26 4h1v4h-1zM27 4h1v4h-1zM28 4h1v4h-1zM29 3h1v5h-1zM30 3h1v5h-1zM31 3h1v5h-1z"
          />
        </pattern>
      </defs>
      <rect width="100%" height="32" fill={`url(#hill-${uid})`} />
    </svg>
  );
}

export function CampfireSprite() {
  return (
    <div className="relative w-10 h-10" aria-hidden="true">
      <svg
        viewBox="0 0 10 10"
        shapeRendering="crispEdges"
        className="pixelated w-full h-full block"
        style={{ animation: "flicker-a 0.5s steps(1) infinite" }}
      >
        <rect x="4" y="1" width="2" height="2" fill="#f8cc47" />
        <rect x="3" y="3" width="4" height="4" fill="#e14b3b" />
        <rect x="2" y="5" width="6" height="2" fill="#e14b3b" />
        <rect x="3" y="4" width="4" height="3" fill="#f29b38" />
        <rect x="4" y="5" width="2" height="2" fill="#f8cc47" />
        <rect x="4" y="6" width="1" height="1" fill="#fff7e6" />
        <rect x="1" y="7" width="8" height="2" fill="#6b402f" />
        <rect x="0" y="8" width="10" height="1" fill="#15111f" />
      </svg>
      <svg
        viewBox="0 0 10 10"
        shapeRendering="crispEdges"
        className="pixelated w-full h-full block absolute inset-0"
        style={{ animation: "flicker-b 0.5s steps(1) infinite" }}
      >
        <rect x="3" y="1" width="1" height="1" fill="#f8cc47" />
        <rect x="5" y="2" width="2" height="2" fill="#e14b3b" />
        <rect x="2" y="4" width="6" height="3" fill="#e14b3b" />
        <rect x="3" y="3" width="4" height="4" fill="#f29b38" />
        <rect x="4" y="4" width="2" height="3" fill="#f8cc47" />
        <rect x="5" y="6" width="1" height="1" fill="#fff7e6" />
        <rect x="1" y="7" width="8" height="2" fill="#6b402f" />
        <rect x="0" y="8" width="10" height="1" fill="#15111f" />
      </svg>
    </div>
  );
}
