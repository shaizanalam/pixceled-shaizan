"use client";

import React from "react";
import type { CartridgeId } from "@/data/portfolio";

export function CartridgeScene({
  id,
  className = "w-full aspect-[16/10]",
}: {
  id: CartridgeId;
  className?: string;
}) {
  switch (id) {
    case "xplora":
      return (
        <svg viewBox="0 0 80 50" shapeRendering="crispEdges" className={`pixelated ${className}`}>
          <rect width="80" height="50" fill="#15111f" />
          <rect x="0" y="38" width="80" height="12" fill="#2a2142" />
          <rect x="8" y="40" width="10" height="4" fill="#15111f" />
          <rect x="22" y="40" width="10" height="4" fill="#15111f" />
          <rect x="36" y="40" width="10" height="4" fill="#15111f" />
          <rect x="50" y="40" width="10" height="4" fill="#15111f" />
          <rect x="64" y="40" width="10" height="4" fill="#15111f" />
          <rect x="10" y="8" width="18" height="2" fill="#e14b3b" />
          <rect x="52" y="10" width="18" height="2" fill="#8ed2f2" />
          <rect x="6" y="28" width="14" height="2" fill="#8ed2f2" />
          <rect x="60" y="26" width="14" height="2" fill="#e14b3b" />
          <rect x="20" y="3" width="40" height="5" fill="#2e6fa3" />
          <rect x="21" y="4" width="38" height="3" fill="#15111f" />
          <rect x="50" y="4" width="8" height="3" fill="#e14b3b" />
          <rect x="23" y="14" width="34" height="11" fill="#e14b3b" />
          <rect x="25" y="15" width="34" height="11" fill="#8ed2f2" />
          <rect x="24" y="14" width="34" height="11" fill="#15111f" />
          <rect x="28" y="17" width="4" height="5" fill="#fff7e6" />
          <rect x="34" y="17" width="4" height="5" fill="#fff7e6" />
          <rect x="40" y="17" width="4" height="5" fill="#fff7e6" />
          <rect x="46" y="17" width="4" height="5" fill="#fff7e6" />
          <rect x="25" y="29" width="14" height="5" fill="#e14b3b" />
          <rect x="41" y="29" width="14" height="5" fill="#fff7e6" />
          <rect x="3" y="3" width="12" height="4" fill="#f29b38" />
          <rect x="65" y="3" width="12" height="4" fill="#74c48c" />
        </svg>
      );
    case "cci":
      return (
        <svg viewBox="0 0 80 50" shapeRendering="crispEdges" className={`pixelated ${className}`}>
          <rect width="80" height="50" fill="#fff7e6" />
          <rect x="0" y="0" width="80" height="6" fill="#2e6fa3" />
          <rect x="4" y="2" width="18" height="2" fill="#f29b38" />
          <rect x="60" y="2" width="16" height="2" fill="#74c48c" />
          <rect x="8" y="12" width="12" height="9" fill="#74c48c" />
          <rect x="10" y="10" width="8" height="4" fill="#2f7a5b" />
          <rect x="13" y="21" width="2" height="5" fill="#2e6fa3" />
          <rect x="8" y="26" width="12" height="4" fill="#15111f" />
          <rect x="9" y="27" width="10" height="2" fill="#8ed2f2" />
          <rect x="26" y="11" width="28" height="18" fill="#f3dfbc" />
          <rect x="28" y="13" width="24" height="3" fill="#15111f" />
          <rect x="28" y="18" width="16" height="2" fill="#2e6fa3" />
          <rect x="28" y="22" width="11" height="4" fill="#2e6fa3" />
          <rect x="41" y="22" width="11" height="4" fill="#74c48c" />
          <rect x="59" y="10" width="15" height="26" fill="#15111f" />
          <rect x="61" y="12" width="11" height="22" fill="#fff7e6" />
          <rect x="62" y="14" width="9" height="4" fill="#74c48c" />
          <rect x="62" y="20" width="9" height="3" fill="#b9aee6" />
          <rect x="62" y="25" width="9" height="3" fill="#f29b38" />
          <rect x="0" y="38" width="80" height="12" fill="#b9aee6" />
          {[6, 18, 30, 42, 54, 66].map((x) => (
            <g key={x}>
              <rect x={x} y="34" width="5" height="5" fill="#15111f" />
              <rect x={x + 1} y="36" width="3" height="3" fill="#e9a47e" />
              <rect x={x - 1} y="40" width="7" height="10" fill="#fff7e6" />
            </g>
          ))}
        </svg>
      );
    case "gillu":
      return (
        <svg viewBox="0 0 80 50" shapeRendering="crispEdges" className={`pixelated ${className}`}>
          <rect width="80" height="50" fill="#15111f" />
          <rect x="8" y="8" width="3" height="3" fill="#4b3d6e" />
          <rect x="14" y="26" width="3" height="3" fill="#2e6fa3" />
          <rect x="66" y="10" width="3" height="3" fill="#7c6fb3" />
          <rect x="68" y="34" width="3" height="3" fill="#4b3d6e" />
          <rect x="22" y="4" width="36" height="42" fill="#2a2142" />
          <rect x="23" y="5" width="34" height="40" fill="#15111f" />
          <rect x="37" y="7" width="6" height="2" fill="#74c48c" />
          <rect x="31" y="12" width="18" height="16" fill="#4b3d6e" />
          <rect x="33" y="11" width="14" height="18" fill="#7c6fb3" />
          <rect x="35" y="17" width="3" height="4" fill="#8ed2f2" />
          <rect x="42" y="17" width="3" height="4" fill="#8ed2f2" />
          <rect x="36" y="18" width="1" height="1" fill="#fff7e6" />
          <rect x="43" y="18" width="1" height="1" fill="#fff7e6" />
          <rect x="26" y="31" width="28" height="5" fill="#2a2142" />
          <rect x="28" y="33" width="16" height="1" fill="#b9aee6" />
          <rect x="26" y="39" width="28" height="4" fill="#2a2142" />
          <rect x="28" y="40" width="2" height="2" fill="#74c48c" />
          <rect x="32" y="40" width="2" height="2" fill="#8ed2f2" />
          <rect x="36" y="40" width="2" height="2" fill="#b9aee6" />
          <rect x="49" y="40" width="3" height="2" fill="#f29b38" />
        </svg>
      );
    case "farming":
      return (
        <svg viewBox="0 0 80 50" shapeRendering="crispEdges" className={`pixelated ${className}`}>
          <rect width="80" height="29" fill="#8ed2f2" />
          <rect x="6" y="4" width="6" height="6" fill="#f8cc47" />
          <rect x="54" y="5" width="18" height="6" fill="#fff7e6" />
          <rect x="46" y="9" width="4" height="1" fill="#2e6fa3" />
          <rect x="48" y="11" width="3" height="1" fill="#2e6fa3" />
          {[8, 17, 56, 66].map((x) => (
            <g key={x}>
              <rect x={x + 1} y="22" width="2" height="7" fill="#2f7a5b" />
              <rect x={x - 1} y="20" width="6" height="3" fill="#74c48c" />
            </g>
          ))}
          <rect x="38" y="21" width="4" height="10" fill="#6b402f" />
          <rect x="32" y="10" width="16" height="12" fill="#f3dfbc" />
          <rect x="33" y="11" width="14" height="10" fill="#fff7e6" />
          <rect x="35" y="13" width="6" height="4" fill="#15111f" />
          <rect x="43" y="13" width="2" height="2" fill="#74c48c" />
          <rect x="43" y="16" width="2" height="2" fill="#8ed2f2" />
          <rect x="0" y="29" width="80" height="21" fill="#6b402f" />
          <rect x="0" y="29" width="80" height="2" fill="#2f7a5b" />
          <rect x="38" y="31" width="4" height="15" fill="#15111f" />
          <rect x="39" y="33" width="2" height="3" fill="#8ed2f2" />
          <rect x="39" y="38" width="2" height="3" fill="#74c48c" />
          <rect x="39" y="43" width="2" height="2" fill="#f29b38" />
          <rect x="55" y="33" width="21" height="13" fill="#15111f" />
          <rect x="57" y="35" width="8" height="3" fill="#8ed2f2" />
          <rect x="67" y="35" width="7" height="3" fill="#74c48c" />
          <rect x="57" y="40" width="17" height="3" fill="#f29b38" />
        </svg>
      );
    case "nutrimentor":
      return (
        <svg viewBox="0 0 80 50" shapeRendering="crispEdges" className={`pixelated ${className}`}>
          <rect width="80" height="50" fill="#15111f" />
          <rect x="5" y="5" width="70" height="40" fill="#2a2142" />
          <rect x="9" y="9" width="28" height="32" fill="#15111f" />
          <rect x="11" y="11" width="4" height="1" fill="#74c48c" />
          <rect x="11" y="11" width="1" height="4" fill="#74c48c" />
          <rect x="31" y="11" width="4" height="1" fill="#74c48c" />
          <rect x="34" y="11" width="1" height="4" fill="#74c48c" />
          <rect x="11" y="38" width="4" height="1" fill="#74c48c" />
          <rect x="11" y="35" width="1" height="4" fill="#74c48c" />
          <rect x="31" y="38" width="4" height="1" fill="#74c48c" />
          <rect x="34" y="35" width="1" height="4" fill="#74c48c" />
          <rect x="15" y="17" width="16" height="16" fill="#fff7e6" />
          <rect x="17" y="20" width="5" height="5" fill="#e14b3b" />
          <rect x="23" y="19" width="6" height="6" fill="#74c48c" />
          <rect x="18" y="26" width="10" height="4" fill="#f29b38" />
          <rect x="41" y="9" width="30" height="9" fill="#4b3d6e" />
          <rect x="43" y="11" width="12" height="2" fill="#74c48c" />
          <rect x="43" y="14" width="22" height="2" fill="#fff7e6" />
          <rect x="41" y="20" width="30" height="9" fill="#4b3d6e" />
          <rect x="43" y="22" width="10" height="2" fill="#f29b38" />
          <rect x="43" y="25" width="18" height="2" fill="#8ed2f2" />
          <rect x="41" y="31" width="30" height="10" fill="#4b3d6e" />
          <rect x="43" y="34" width="4" height="4" fill="#74c48c" />
          <rect x="49" y="35" width="18" height="2" fill="#fff7e6" />
        </svg>
      );
    case "alamsframe":
      return (
        <svg viewBox="0 0 80 50" shapeRendering="crispEdges" className={`pixelated ${className}`}>
          <rect width="80" height="50" fill="#15111f" />
          <rect x="4" y="7" width="18" height="36" fill="#2a2142" />
          <rect x="6" y="10" width="8" height="4" fill="#f29b38" />
          <rect x="8" y="16" width="10" height="3" fill="#f3dfbc" />
          <rect x="8" y="21" width="10" height="3" fill="#8ed2f2" />
          <rect x="8" y="26" width="10" height="3" fill="#74c48c" />
          <rect x="6" y="35" width="5" height="5" fill="#f8cc47" />
          <rect x="11" y="35" width="5" height="5" fill="#2f7a5b" />
          <rect x="26" y="6" width="50" height="35" fill="#f3dfbc" />
          <rect x="28" y="8" width="46" height="31" fill="#15111f" />
          <rect x="29" y="9" width="44" height="17" fill="#8ed2f2" />
          <rect x="62" y="12" width="6" height="6" fill="#f8cc47" />
          <rect x="29" y="21" width="44" height="9" fill="#b9aee6" />
          <rect x="29" y="28" width="44" height="10" fill="#2f7a5b" />
          <rect x="47" y="41" width="8" height="3" fill="#f29b38" />
          <rect x="40" y="44" width="22" height="2" fill="#f3dfbc" />
        </svg>
      );
  }
}
