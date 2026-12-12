"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useMotion } from "@/components/motion/MotionProvider";
import { sasmiraContent } from "@/lib/content/sasmiraContent";
import { SectionThreadConnector } from "@/components/visual/SectionThreadConnector";

export function EducationSection() {
  const { reducedMotion } = useMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const secondaryPhotoRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (reducedMotion || !secondaryPhotoRef.current) return;
      gsap.registerPlugin(ScrollTrigger);
      gsap.fromTo(
        secondaryPhotoRef.current,
        { y: 24 },
        {
          y: -18,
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

  const { education } = sasmiraContent;

  return (
    <section
      id="education"
      ref={sectionRef}
      aria-labelledby="education-heading"
      className="archival-transition-surface relative w-full text-[var(--carbon-black)] py-24 sm:py-32 lg:py-40 overflow-hidden border-t border-[var(--light-border)]"
    >
      <SectionThreadConnector
        variant="ivory"
        pathD="M 720 0 C 720 70, 560 110, 480 185 C 430 230, 560 250, 720 260"
      />

      <div
        className="mx-auto relative z-10"
        style={{
          maxWidth: "var(--grid-max-width)",
          paddingLeft: "var(--grid-margin)",
          paddingRight: "var(--grid-margin)",
        }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left: Asymmetrical Documentary Photography */}
          <div className="lg:col-span-6 relative">
            <div className="border border-[var(--light-border)] bg-[#DFD7C8] overflow-hidden">
              <img
                src={education.primaryImage}
                alt={education.primaryAlt}
                loading="lazy"
                decoding="async"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>

            <div
              ref={secondaryPhotoRef}
              className="mt-6 sm:mt-0 sm:w-[58%] sm:ml-auto sm:-mt-16 relative z-10 border border-[var(--light-border)] bg-[var(--archival-ivory)] p-2.5 shadow-[0_20px_48px_rgba(25,27,28,0.14)]"
            >
              <img
                src={education.campusImage}
                alt={education.campusAlt}
                loading="lazy"
                decoding="async"
                className="w-full aspect-[16/10] object-cover"
              />
              <p className="mt-2 mb-0 font-mono-tech text-[9.5px] tracking-[0.14em] uppercase text-[rgba(25,27,28,0.65)]">
                SASMIRA WORLI CAMPUS · MUMBAI
              </p>
            </div>
          </div>

          {/* Right: Editorial Heading & Verified Institutions Directory */}
          <div className="lg:col-span-6 lg:pl-6">
            <p className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[rgba(25,27,28,0.62)] mb-4">
              {education.eyebrow}
            </p>
            <h2
              id="education-heading"
              className="font-display text-[clamp(44px,5.6vw,78px)] leading-[0.95] tracking-[-0.03em] text-[var(--carbon-black)] m-0"
            >
              Engineering the{" "}
              <span className="italic text-[var(--research-blue)]">
                next generation.
              </span>
            </h2>
            <p className="mt-5 text-[15.5px] sm:text-[16.5px] leading-[1.65] text-[rgba(25,27,28,0.82)] max-w-xl">
              {education.description}
            </p>

            {/* Institutional Directory */}
            <div className="mt-10 border-t border-[var(--light-border)] divide-y divide-[var(--light-border)]">
              {education.institutions.map((inst) => (
                <a
                  key={inst.acronym}
                  href={inst.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 py-4 text-[var(--carbon-black)] hover:text-[var(--research-blue)] transition-colors"
                >
                  <div>
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono-tech text-[10.5px] tracking-[0.14em] uppercase text-[var(--research-blue)]">
                        {inst.acronym}
                      </span>
                      <span className="font-display text-2xl sm:text-[26px] leading-[1.12]">
                        {inst.name}
                      </span>
                    </div>
                    <p className="mt-1 mb-0 text-[13.5px] text-[rgba(25,27,28,0.72)]">
                      {inst.focus}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="shrink-0 font-mono-tech text-sm transition-transform duration-200 group-hover:translate-x-[3px] group-hover:-translate-y-[3px]"
                  >
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
