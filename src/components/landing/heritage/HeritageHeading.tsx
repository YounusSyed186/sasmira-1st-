"use client";

import React from "react";
import { heritageSectionData } from "./heritage.data";
import styles from "./heritage.module.css";

interface HeritageHeadingProps {
  labelRef: React.RefObject<HTMLDivElement | null>;
  dividerRef: React.RefObject<HTMLDivElement | null>;
  introRef: React.RefObject<HTMLParagraphElement | null>;
}

export function HeritageHeading({
  labelRef,
  dividerRef,
  introRef,
}: HeritageHeadingProps) {
  const { label, headlineLines, introduction } = heritageSectionData;

  return (
    <div className="relative z-10">
      {/* Chapter Label + Editorial Hairline */}
      <div ref={labelRef} className="flex items-center gap-6 mb-7 sm:mb-9">
        <span className="font-sans-ui text-[11px] sm:text-[12px] font-medium tracking-[0.25em] uppercase text-[#594B3D]">
          {label}
        </span>
        <div
          ref={dividerRef}
          aria-hidden="true"
          className={`${styles.journeyDivider} will-change-transform`}
        />
      </div>

      {/* Main Monumental Editorial Headline */}
      <h2
        id="heritage-intro-heading"
        className="font-display font-normal text-[clamp(38px,7vw,48px)] md:text-[clamp(42px,5vw,56px)] lg:text-[clamp(44px,4.25vw,72px)] leading-[1.09] tracking-[-0.025em] text-[#302319] m-0"
      >
        {headlineLines.map((line, idx) => (
          <span key={line.text} className="block overflow-hidden pb-[0.06em]">
            <span
              data-heritage-line={idx}
              className={`block will-change-transform ${
                line.italic ? "italic text-[#85613F]" : "text-[#302319]"
              }`}
            >
              {line.text}
            </span>
          </span>
        ))}
      </h2>

      {/* Institutional Introduction */}
      <p
        ref={introRef}
        className="mt-7 sm:mt-8 mb-0 max-w-[540px] text-[15.5px] sm:text-[16.5px] lg:text-[17px] leading-[1.7] font-normal text-[#594B3D] will-change-transform"
      >
        {introduction}
      </p>
    </div>
  );
}
