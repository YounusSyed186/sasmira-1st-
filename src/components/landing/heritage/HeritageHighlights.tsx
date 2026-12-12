"use client";

import React from "react";
import { heritageSectionData, HeritageHighlightItem } from "./heritage.data";

function HighlightIcon({ type }: { type: HeritageHighlightItem["icon"] }) {
  const props = {
    width: 32,
    height: 32,
    viewBox: "0 0 32 32",
    fill: "none",
    stroke: "#795531",
    strokeWidth: 1.4,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  switch (type) {
    case "building":
      return (
        <svg {...props}>
          <path d="M5 27H27" />
          <path d="M7 27V13" />
          <path d="M13 27V13" />
          <path d="M19 27V13" />
          <path d="M25 27V13" />
          <path d="M4 13L16 5L28 13H4Z" />
          <path d="M6 23H26" />
        </svg>
      );
    case "microscope":
      return (
        <svg {...props}>
          <path d="M9 27H23" />
          <path d="M14 27V22" />
          <path d="M19 9L13 15L16 18L22 12L19 9Z" />
          <path d="M20.5 10.5L22.5 8.5" />
          <path d="M12 16L10 18" />
          <path d="M18 16C21 17 22.5 19.5 22.5 22.5C22.5 24.5 21 26 19 27" />
          <path d="M10 21H17" />
        </svg>
      );
    case "layers":
      return (
        <svg {...props}>
          <path d="M16 6L27 11.5L16 17L5 11.5L16 6Z" />
          <path d="M5 16.5L16 22L27 16.5" />
          <path d="M5 21.5L16 27L27 21.5" />
        </svg>
      );
    case "leaf":
      return (
        <svg {...props}>
          <path d="M7 25C7 15 13 8 25 7C24 19 17 25 7 25Z" />
          <path d="M7 25C12 20 17 15 22 10" />
        </svg>
      );
  }
}

export function HeritageHighlights() {
  const { highlights } = heritageSectionData;

  return (
    <div className="relative z-10 mt-12 sm:mt-14 lg:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-y-8 max-w-[920px]">
      {highlights.map((item, idx) => (
        <div
          key={item.id}
          data-heritage-highlight
          className={`relative flex flex-col items-start ${
            idx === 0 ? "pr-4 lg:pr-7" : "pl-4 lg:pl-7 pr-4 lg:pr-7"
          }`}
        >
          {/* Thin Vertical Separator (skip first in row) */}
          {idx > 0 && (
            <span
              data-heritage-sep
              aria-hidden="true"
              className={`absolute left-0 top-1 bottom-1 w-px bg-[#B49A77]/55 origin-top ${
                idx === 2 ? "hidden lg:block" : "block"
              }`}
            />
          )}

          <div className="mb-3">
            <HighlightIcon type={item.icon} />
          </div>

          <div className="font-display text-[25px] sm:text-[28px] lg:text-[32px] leading-[1.08] font-normal text-[#302319]">
            {item.title}
          </div>

          <div className="mt-2 font-sans-ui text-[9.5px] sm:text-[10.5px] leading-[1.55] tracking-[0.14em] uppercase text-[#594B3D]">
            {item.description}
          </div>
        </div>
      ))}
    </div>
  );
}
