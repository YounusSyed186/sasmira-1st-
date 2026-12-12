"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useMotion } from "@/components/motion/MotionProvider";
import { sasmiraContent } from "@/lib/content/sasmiraContent";
import { SectionThreadConnector } from "@/components/visual/SectionThreadConnector";

export function LaboratoriesSection() {
  const { reducedMotion } = useMotion();
  const { laboratories } = sasmiraContent;
  const [activeIndex, setActiveIndex] = useState(0);
  const photoWrapRef = useRef<HTMLDivElement>(null);
  const sweepLineRef = useRef<HTMLDivElement>(null);

  const activeCategory = laboratories.categories[activeIndex];

  const handleSelect = (idx: number) => {
    if (idx === activeIndex) return;
    setActiveIndex(idx);

    if (reducedMotion || !photoWrapRef.current || !sweepLineRef.current) return;

    gsap.fromTo(
      sweepLineRef.current,
      { left: "0%", opacity: 0.9 },
      { left: "100%", opacity: 0, duration: 0.65, ease: "power2.inOut" }
    );
    gsap.fromTo(
      photoWrapRef.current,
      { opacity: 0.55, scale: 1.02 },
      { opacity: 1, scale: 1, duration: 0.65, ease: "power3.out" }
    );
  };

  return (
    <section
      id="laboratories"
      aria-labelledby="labs-heading"
      className="archival-transition-surface relative w-full text-[var(--carbon-black)] py-24 sm:py-32 lg:py-36 overflow-hidden border-t border-[var(--light-border)]"
    >
      <SectionThreadConnector
        variant="ivory"
        pathD="M 720 0 L 720 110 C 720 165, 580 185, 520 260"
      />

      <div
        className="mx-auto relative z-10"
        style={{
          maxWidth: "var(--grid-max-width)",
          paddingLeft: "var(--grid-margin)",
          paddingRight: "var(--grid-margin)",
        }}
      >
        {/* Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12 lg:mb-16 items-end">
          <div className="lg:col-span-7">
            <p className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[rgba(25,27,28,0.62)] mb-4">
              {laboratories.eyebrow}
            </p>
            <h2
              id="labs-heading"
              className="font-display text-[clamp(44px,6vw,84px)] leading-[0.94] tracking-[-0.03em] text-[var(--carbon-black)] m-0"
            >
              The science of{" "}
              <span className="italic text-[var(--research-blue)]">
                precision.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15.5px] leading-[1.6] text-[rgba(25,27,28,0.8)] m-0">
              {laboratories.description}
            </p>
          </div>
        </div>

        {/* 60/40 Documentary Exhibition Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Documentary Laboratory Photography (7 cols ~ 60%) */}
          <div className="lg:col-span-7 flex flex-col justify-between border border-[var(--light-border)] bg-[#E2DACB]">
            <div className="relative overflow-hidden aspect-[16/11] bg-[var(--scientific-midnight)]">
              <div ref={photoWrapRef} className="h-full w-full">
                <img
                  src={activeCategory.image}
                  alt={activeCategory.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              {/* Signature vertical exhibition sweep line */}
              <div
                ref={sweepLineRef}
                aria-hidden="true"
                className="pointer-events-none absolute top-0 bottom-0 left-0 w-px bg-[var(--archival-ivory)] opacity-0"
              />
            </div>

            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[var(--light-border)]">
              <div>
                <p className="font-mono-tech text-[10px] tracking-[0.15em] uppercase text-[rgba(25,27,28,0.6)] m-0">
                  {activeCategory.number} · {activeCategory.subtitle}
                </p>
                <p className="mt-1.5 text-[14.5px] leading-[1.55] text-[rgba(25,27,28,0.85)] m-0 max-w-xl">
                  {activeCategory.description}
                </p>
              </div>
              <a
                href={activeCategory.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-2 border border-[var(--carbon-black)] px-4 py-2.5 text-[12.5px] font-semibold text-[var(--carbon-black)] hover:bg-[var(--carbon-black)] hover:text-[var(--archival-ivory)] transition-colors"
              >
                <span>Testing Services</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          {/* Vertical Testing Category Index (Dark Slate Architectural Panel) */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[var(--scientific-midnight)] text-[var(--hero-text-primary)] p-6 sm:p-8 border border-[var(--dark-border)]">
            <div
              role="tablist"
              aria-label="SASMIRA testing laboratory categories"
              className="flex flex-col divide-y divide-[var(--dark-border)]"
            >
              {laboratories.categories.map((cat, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelect(idx)}
                    className={`group text-left py-5 px-3 transition-colors duration-200 cursor-pointer flex items-baseline justify-between gap-4 ${
                      isActive
                        ? "bg-[rgba(237,230,218,0.08)] text-[var(--archival-ivory)]"
                        : "bg-transparent text-[var(--hero-text-secondary)] hover:text-[var(--hero-text-primary)]"
                    }`}
                  >
                    <div>
                      <span className="block font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[var(--heritage-stone)]">
                        {cat.number} · {cat.subtitle}
                      </span>
                      <span className="block font-display text-3xl sm:text-[34px] leading-[1.08] mt-1">
                        {cat.title}
                      </span>
                    </div>
                    <span
                      aria-hidden="true"
                      className={`font-mono-tech text-xs transition-transform duration-200 ${
                        isActive ? "translate-x-0 opacity-100 text-[var(--archival-ivory)]" : "-translate-x-2 opacity-0 group-hover:opacity-60"
                      }`}
                    >
                      →
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Verified Accreditation Caption */}
            <p className="mt-6 pt-4 font-mono-tech text-[10.5px] leading-[1.6] tracking-[0.12em] uppercase text-[var(--titanium-silver)] border-t border-[var(--dark-border)]">
              {laboratories.accreditationNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
