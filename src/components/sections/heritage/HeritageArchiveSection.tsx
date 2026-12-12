"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useMotion } from "@/components/motion/MotionProvider";
import { sasmiraContent } from "@/lib/content/sasmiraContent";

export function HeritageArchiveSection() {
  const { reducedMotion } = useMotion();
  const { heritage } = sasmiraContent;
  const [activeIdx, setActiveIdx] = useState(0);
  const printRef = useRef<HTMLDivElement>(null);

  const active = heritage.milestones[activeIdx];

  const selectMilestone = (idx: number) => {
    if (idx === activeIdx) return;
    setActiveIdx(idx);
    if (reducedMotion || !printRef.current) return;
    gsap.fromTo(
      printRef.current,
      { y: 8, opacity: 0.65 },
      { y: 0, opacity: 1, duration: 0.45, ease: "power2.out" }
    );
  };

  return (
    <section
      id="heritage-archive"
      aria-labelledby="heritage-heading"
      className="relative w-full bg-[#E5DDD0] text-[var(--carbon-black)] py-24 sm:py-32 lg:py-36 overflow-hidden border-t border-[var(--light-border)]"
    >
      <div
        className="mx-auto relative z-10"
        style={{
          maxWidth: "var(--grid-max-width)",
          paddingLeft: "var(--grid-margin)",
          paddingRight: "var(--grid-margin)",
        }}
      >
        {/* 3-Column Reference-Faithful Archival Exhibition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left: Authentic 75th Anniversary Institutional Artifact */}
          <div className="lg:col-span-3 flex flex-col items-start gap-4">
            <div className="w-40 sm:w-48 border border-[var(--light-border)] bg-[var(--archival-ivory)] p-3 shadow-sm">
              <img
                src={heritage.anniversaryImage}
                alt={heritage.anniversaryAlt}
                loading="lazy"
                decoding="async"
                className="w-full h-auto object-contain mix-blend-multiply"
              />
            </div>
            <span className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[rgba(25,27,28,0.62)]">
              75 YEARS OF INSTITUTIONAL EXCELLENCE
            </span>
          </div>

          {/* Center: Narrative & Active Era */}
          <div className="lg:col-span-4">
            <p className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[rgba(25,27,28,0.62)] mb-3">
              {heritage.eyebrow}
            </p>
            <h2
              id="heritage-heading"
              className="font-display text-[clamp(38px,4.5vw,58px)] leading-[1.0] tracking-[-0.025em] text-[var(--carbon-black)] mb-5"
            >
              A legacy of{" "}
              <span className="italic text-[var(--research-blue)]">
                scientific progress.
              </span>
            </h2>

            <div aria-live="polite">
              <p className="font-mono-tech text-[10.5px] tracking-[0.15em] uppercase text-[var(--research-blue)] mb-2">
                {active.year} · {active.title}
              </p>
              <p className="text-[15.5px] leading-[1.65] text-[rgba(25,27,28,0.84)] m-0">
                {active.description}
              </p>
            </div>
          </div>

          {/* Right: Archival Print */}
          <div className="lg:col-span-5">
            <div
              ref={printRef}
              className="relative overflow-hidden border border-[var(--light-border)] bg-[var(--archival-ivory)] p-3 shadow-[0_20px_50px_rgba(25,27,28,0.12)]"
            >
              <img
                src={active.image}
                alt={active.imageAlt}
                loading="lazy"
                decoding="async"
                className="w-full aspect-[16/10] object-cover sepia-[24%] contrast-[1.04]"
              />
              <div className="pt-2.5 flex items-center justify-between font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[rgba(25,27,28,0.62)]">
                <span>ARCHIVE PLATE · {active.year}</span>
                <span>{active.era}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Horizontal Interactive Timeline Rail */}
        <div className="mt-16 lg:mt-20 pt-6 border-t border-[var(--light-border)]">
          <div
            role="tablist"
            aria-label="SASMIRA historical milestones"
            className="grid grid-cols-2 sm:grid-cols-5 gap-4"
          >
            {heritage.milestones.map((m, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={m.year}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => selectMilestone(idx)}
                  className={`text-left pt-3 border-t-2 transition-colors cursor-pointer bg-transparent ${
                    isSelected
                      ? "border-[var(--research-blue)] text-[var(--carbon-black)]"
                      : "border-transparent text-[rgba(25,27,28,0.55)] hover:text-[var(--carbon-black)]"
                  }`}
                >
                  <span className="block font-display text-2xl sm:text-3xl leading-none">
                    {m.year}
                  </span>
                  <span className="block font-mono-tech text-[10px] tracking-[0.12em] uppercase mt-1.5">
                    {m.era}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
