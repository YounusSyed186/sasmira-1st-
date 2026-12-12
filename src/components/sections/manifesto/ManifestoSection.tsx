"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useMotion } from "@/components/motion/MotionProvider";
import { sasmiraContent } from "@/lib/content/sasmiraContent";
import { SectionThreadConnector } from "@/components/visual/SectionThreadConnector";

type KeywordKey = "investigate" | "innovate" | "transform";

export function ManifestoSection() {
  const { reducedMotion } = useMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [activeKeyword, setActiveKeyword] = useState<KeywordKey | null>(null);

  useGSAP(
    () => {
      if (reducedMotion) return;
      gsap.registerPlugin(ScrollTrigger);

      const statements = gsap.utils.toArray<HTMLElement>("[data-manifesto-line]");
      gsap.fromTo(
        statements,
        { clipPath: "inset(0 100% 0 0)", x: -18, opacity: 0.4 },
        {
          clipPath: "inset(0 0% 0 0)",
          x: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        "[data-manifesto-photo]",
        { y: 24, opacity: 0.8 },
        {
          y: -12,
          opacity: 1,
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

  const { manifesto } = sasmiraContent;
  const keywordKeys: KeywordKey[] = ["investigate", "innovate", "transform"];
  const preview = activeKeyword ? manifesto.hoverImages[activeKeyword] : null;

  return (
    <section
      id="manifesto-destination"
      ref={sectionRef}
      aria-labelledby="manifesto-heading"
      className="archival-transition-surface relative w-full text-[var(--carbon-black)] py-24 sm:py-32 lg:py-40 overflow-hidden border-t border-[var(--light-border)]"
    >
      <SectionThreadConnector
        variant="ivory"
        pathD="M 720 0 C 720 65, 640 120, 720 190 C 780 235, 720 260, 720 260"
      />

      <div
        className="mx-auto relative z-10"
        style={{
          maxWidth: "var(--grid-max-width)",
          paddingLeft: "var(--grid-margin)",
          paddingRight: "var(--grid-margin)",
        }}
      >
        <p className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[rgba(25,27,28,0.62)] mb-8 lg:mb-12">
          {manifesto.eyebrow}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          {/* Left & Center: Monumental Editorial Statements */}
          <div className="lg:col-span-7 relative">
            <h2 id="manifesto-heading" className="sr-only">
              We investigate. We innovate. We transform.
            </h2>

            <div className="flex flex-col gap-2 sm:gap-3">
              {manifesto.statements.map((line, idx) => {
                const key = keywordKeys[idx];
                const isLast = idx === 2;
                const indentClass =
                  idx === 1
                    ? "sm:pl-12 lg:pl-20"
                    : idx === 2
                    ? "sm:pl-4 lg:pl-8"
                    : "";

                return (
                  <div
                    key={line}
                    data-manifesto-line
                    className={`font-display text-[clamp(48px,8.5vw,108px)] leading-[0.94] tracking-[-0.03em] ${indentClass}`}
                  >
                    <button
                      type="button"
                      onMouseEnter={() => setActiveKeyword(key)}
                      onMouseLeave={() => setActiveKeyword(null)}
                      onFocus={() => setActiveKeyword(key)}
                      onBlur={() => setActiveKeyword(null)}
                      className={`text-left bg-transparent border-0 p-0 cursor-default transition-colors duration-200 hover:text-[var(--research-blue)] focus-visible:outline-offset-4 ${
                        isLast ? "italic text-[var(--research-blue)]" : "text-[var(--carbon-black)]"
                      }`}
                    >
                      {line}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Supplementary Hover Documentary Preview (Desktop) */}
            {preview && (
              <div
                aria-hidden="true"
                className="hidden lg:block absolute -right-4 top-8 w-56 aspect-[4/3] overflow-hidden border border-[var(--light-border)] bg-[var(--archival-ivory)] shadow-[0_20px_48px_rgba(16,28,36,0.14)] pointer-events-none transition-opacity duration-250"
              >
                <img
                  src={preview.src}
                  alt=""
                  className="h-full w-full object-cover"
                />
              </div>
            )}
          </div>

          {/* Right Column: Institutional Narrative + Authentic Headquarters */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-10 lg:pt-4">
            <div className="max-w-md">
              <p className="text-[16px] sm:text-[17px] leading-[1.65] text-[rgba(25,27,28,0.82)] m-0">
                {manifesto.copy}
              </p>

              <a
                href={manifesto.ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-7 inline-flex items-center gap-2.5 border-b border-[var(--carbon-black)] pb-1.5 text-[13.5px] font-semibold tracking-[0.02em] text-[var(--carbon-black)] hover:text-[var(--research-blue)] hover:border-[var(--research-blue)] transition-colors duration-200"
              >
                <span>{manifesto.ctaLabel}</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-250 group-hover:translate-x-[3px] group-hover:-translate-y-[3px]"
                >
                  ↗
                </span>
              </a>
            </div>

            <figure
              data-manifesto-photo
              className="m-0 relative overflow-hidden"
            >
              <img
                src={manifesto.buildingImage}
                alt={manifesto.buildingAlt}
                loading="lazy"
                decoding="async"
                className="w-full aspect-[16/10] object-cover sepia-[32%] contrast-[1.06] brightness-[0.96]"
                style={{
                  maskImage:
                    "linear-gradient(to right, transparent 0%, #000 12%, #000 100%)",
                  WebkitMaskImage:
                    "linear-gradient(to right, transparent 0%, #000 12%, #000 100%)",
                }}
              />
              <figcaption className="pt-2.5 flex items-center justify-between font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[rgba(25,27,28,0.62)]">
                <span>SASMIRA HEADQUARTERS · WORLI, MUMBAI</span>
                <span>EST. 1950</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
