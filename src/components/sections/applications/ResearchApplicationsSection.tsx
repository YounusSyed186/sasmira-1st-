"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useMotion } from "@/components/motion/MotionProvider";
import { sasmiraContent } from "@/lib/content/sasmiraContent";
import { SectionThreadConnector } from "@/components/visual/SectionThreadConnector";

export function ResearchApplicationsSection() {
  const { reducedMotion } = useMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const { applications } = sasmiraContent;
  const active = applications.chapters[activeIdx];

  useGSAP(
    () => {
      if (reducedMotion || !imageRef.current) return;
      gsap.registerPlugin(ScrollTrigger);
      gsap.fromTo(
        imageRef.current,
        { scale: 1.07 },
        {
          scale: 1.0,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.7,
          },
        }
      );
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      id="research-applications"
      ref={sectionRef}
      aria-labelledby="applications-heading"
      className="relative w-full bg-[var(--scientific-midnight)] text-[var(--hero-text-primary)] py-24 sm:py-32 lg:py-36 overflow-hidden"
    >
      <SectionThreadConnector
        variant="dark"
        pathD="M 720 0 C 720 65, 620 115, 580 185 C 540 245, 720 260, 720 260"
      />

      <div
        className="mx-auto relative z-10"
        style={{
          maxWidth: "var(--grid-max-width)",
          paddingLeft: "var(--grid-margin)",
          paddingRight: "var(--grid-margin)",
        }}
      >
        {/* Top Editorial Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12 lg:mb-16 items-end">
          <div className="lg:col-span-7">
            <p className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[var(--heritage-stone)] mb-4">
              {applications.eyebrow}
            </p>
            <h2
              id="applications-heading"
              className="font-display text-[clamp(42px,5.8vw,82px)] leading-[0.95] tracking-[-0.03em] text-[var(--hero-text-primary)] m-0"
            >
              Research that{" "}
              <span className="italic text-[var(--archival-ivory)]">
                lives in the real world.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15.5px] leading-[1.65] text-[var(--hero-text-secondary)] m-0">
              {applications.description}
            </p>
          </div>
        </div>

        {/* Sequential Documentary Window + Chapter Selector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-4 flex flex-col divide-y divide-[var(--dark-border)] border-y border-[var(--dark-border)]">
            {applications.chapters.map((ch, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-pressed={isSelected}
                  className={`text-left py-5 px-3 transition-colors cursor-pointer flex items-baseline justify-between gap-4 ${
                    isSelected
                      ? "bg-[rgba(237,230,218,0.06)] text-[var(--archival-ivory)]"
                      : "bg-transparent text-[var(--hero-text-secondary)] hover:text-[var(--hero-text-primary)]"
                  }`}
                >
                  <div>
                    <span className="block font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[var(--heritage-stone)]">
                      {ch.number} · {ch.subtitle}
                    </span>
                    <span className="block font-display text-2xl sm:text-3xl mt-1">
                      {ch.title}
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`font-mono-tech text-xs ${
                      isSelected ? "opacity-100" : "opacity-30"
                    }`}
                  >
                    →
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8 border border-[var(--dark-border)] bg-[var(--hero-deep-shadow)] flex flex-col justify-between overflow-hidden">
            <div className="relative aspect-[16/10] overflow-hidden">
              <img
                ref={imageRef}
                src={active.image}
                alt={active.imageAlt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover will-change-transform"
              />
              {active.isConceptual && (
                <span className="absolute top-4 right-4 bg-[rgba(8,15,20,0.82)] border border-[var(--dark-border)] px-3 py-1 font-mono-tech text-[9.5px] tracking-[0.14em] uppercase text-[var(--heritage-stone)]">
                  Conceptual Material Visualization
                </span>
              )}
            </div>

            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[var(--dark-border)]">
              <p className="text-[14.5px] leading-[1.6] text-[var(--hero-text-secondary)] m-0 max-w-xl">
                {active.description}
              </p>
              <a
                href={active.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-2 border border-[var(--archival-ivory)] px-4 py-2.5 text-[12.5px] font-medium text-[var(--archival-ivory)] hover:bg-[var(--archival-ivory)] hover:text-[var(--carbon-black)] transition-colors"
              >
                <span>Explore domain</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
