"use client";

import React from "react";

interface HeroContentProps {
  supportingRef: React.RefObject<HTMLDivElement | null>;
  ctaRef: React.RefObject<HTMLDivElement | null>;
  scrollContentRef: React.RefObject<HTMLDivElement | null>;
}

export function HeroContent({
  supportingRef,
  ctaRef,
  scrollContentRef,
}: HeroContentProps) {
  return (
    <div
      ref={scrollContentRef}
      className="relative z-30 mt-4 sm:mt-6 lg:mt-8 max-w-[360px] lg:max-w-[430px] will-change-transform"
    >
      <div ref={supportingRef} className="will-change-transform">
        <p className="m-0 text-[15px] sm:text-[16px] lg:text-[17px] leading-[1.6] text-[var(--hero-text-secondary)] font-normal">
          Advancing the textile and education industries through scientific
          research, technological innovation and human ingenuity.
        </p>
      </div>

      <div
        ref={ctaRef}
        className="mt-6 sm:mt-8 flex flex-wrap items-center gap-6 will-change-transform"
      >
        <a
          href="#research-atlas"
          data-hero-primary-cta="true"
          className="group inline-flex h-[48px] sm:h-[50px] items-center gap-3 rounded-[2px] bg-[var(--archival-ivory)] px-6 text-[13.5px] font-semibold tracking-[0.02em] text-[var(--carbon-black)] hover:bg-[#F7F3EC] transition-colors duration-250 focus-visible:outline-offset-4"
        >
          <span>Explore our research</span>
          <span
            aria-hidden="true"
            className="inline-block text-[15px] transition-transform duration-300 ease-out group-hover:translate-x-[3px] group-hover:-translate-y-[3px]"
          >
            ↗
          </span>
        </a>

        <a
          href="#manifesto-destination"
          className="nav-link-underline inline-flex items-center py-2 text-[13.5px] font-medium tracking-[0.02em] text-[var(--archival-ivory)] hover:text-[var(--heritage-stone)] transition-colors duration-200"
        >
          Discover SASMIRA
        </a>
      </div>
    </div>
  );
}

