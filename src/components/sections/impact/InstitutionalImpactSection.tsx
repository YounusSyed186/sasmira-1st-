"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useMotion } from "@/components/motion/MotionProvider";
import { sasmiraContent } from "@/lib/content/sasmiraContent";

export function InstitutionalImpactSection() {
  const { reducedMotion } = useMotion();
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reducedMotion) return;
      gsap.registerPlugin(ScrollTrigger);
      const digits = gsap.utils.toArray<HTMLElement>("[data-impact-stat]");
      gsap.fromTo(
        digits,
        { yPercent: 35, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  const { impact } = sasmiraContent;

  return (
    <section
      id="institutional-impact"
      ref={sectionRef}
      aria-labelledby="impact-heading"
      className="relative w-full bg-[var(--hero-deep-shadow)] text-[var(--hero-text-primary)] py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      {/* Subtle Monochromatic Woven Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src="/assets/sasmira/textures/generated/macro-textile-weave-enhanced.webp"
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover opacity-[0.14] grayscale"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(16,28,36,0.65) 0%, rgba(8,15,20,0.95) 85%)",
          }}
        />
      </div>

      <div
        className="mx-auto relative z-10"
        style={{
          maxWidth: "var(--grid-max-width)",
          paddingLeft: "var(--grid-margin)",
          paddingRight: "var(--grid-margin)",
        }}
      >
        <div className="mb-14 lg:mb-20">
          <p className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[var(--heritage-stone)] mb-4">
            {impact.eyebrow}
          </p>
          <h2
            id="impact-heading"
            className="font-display text-[clamp(42px,5.5vw,76px)] leading-[0.95] tracking-[-0.03em] text-[var(--hero-text-primary)] m-0"
          >
            The measure of{" "}
            <span className="italic text-[var(--archival-ivory)]">
              progress.
            </span>
          </h2>
        </div>

        {/* Horizontal Monumental Typographic Exhibition */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-y-10 gap-x-8 border-t border-[var(--dark-border)] pt-12 items-start">
          {impact.stats.map((stat, idx) => {
            const colSpan = idx === 0 ? "lg:col-span-3" : "lg:col-span-3";
            const sizeClass =
              idx === 0
                ? "text-[clamp(72px,7.5vw,112px)]"
                : "text-[clamp(60px,6.2vw,92px)]";

            return (
              <div
                key={stat.label}
                data-impact-stat
                className={`${colSpan} border-l border-[var(--technical-line)] pl-5`}
              >
                <div
                  className={`font-display ${sizeClass} leading-[0.88] tracking-[-0.035em] text-[var(--archival-ivory)]`}
                >
                  {stat.value}
                </div>
                <div className="mt-3 font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[var(--hero-text-primary)]">
                  {stat.label}
                </div>
                <div className="mt-1 text-[13px] text-[var(--titanium-silver)]">
                  {stat.note}
                </div>
              </div>
            );
          })}
        </div>

        {/* Restrained Partner Exhibition (Unified Archival Band with Multiply Blending) */}
        <div className="mt-20 pt-10 border-t border-[var(--dark-border)]">
          <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[var(--titanium-silver)] mb-5">
            SELECTED INDUSTRY &amp; INSTITUTIONAL COLLABORATORS
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-6 items-center bg-[rgba(237,230,218,0.92)] px-6 py-5 border border-[var(--dark-border)]">
            {impact.partners.map((partner) => (
              <div
                key={partner.name}
                className="flex h-12 items-center justify-center"
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  loading="lazy"
                  decoding="async"
                  className="max-h-9 w-auto object-contain mix-blend-multiply contrast-[1.08]"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
