"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ShaizanStandingSvg } from "@/components/PixelArt";

export default function NotFound() {
  const [countdown, setCountdown] = useState(10);

  useEffect(() => {
    if (countdown <= 0) return;
    const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  return (
    <main className="min-h-screen bg-[#15111f] text-[#fff7e6] flex flex-col items-center justify-center px-4 text-center">
      <div className="mb-6">
        <ShaizanStandingSvg className="w-12 h-19 mx-auto" />
      </div>
      <h1 className="text-display text-[#f29b38] footer-wordmark-shadow uppercase mb-4">
        GAME OVER
      </h1>
      <p className="font-pixel text-2xl text-[#fff7e6]/85 mb-8">
        Continue? {countdown}
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Link href="/" className="btn">
          <span>Yes, continue ▸</span>
        </Link>
        <Link href="/#levels" className="btn btn-dark">
          <span>Level select</span>
        </Link>
      </div>
    </main>
  );
}
