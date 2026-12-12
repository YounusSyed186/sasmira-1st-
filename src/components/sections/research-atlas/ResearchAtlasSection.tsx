"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useMotion } from "@/components/motion/MotionProvider";
import { sasmiraContent, ResearchDomain } from "@/lib/content/sasmiraContent";
import { SectionThreadConnector } from "@/components/visual/SectionThreadConnector";
import { AtlasTextileField } from "./AtlasTextileField";

export function ResearchAtlasSection() {
  const { reducedMotion } = useMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const [selectedDomain, setSelectedDomain] = useState<ResearchDomain | null>(null);

  useGSAP(() => {
    if (reducedMotion || !bgRef.current) return;
    gsap.registerPlugin(ScrollTrigger);
    gsap.fromTo(bgRef.current, { scale: 1.08, xPercent: 2 }, {
      scale: 1, xPercent: -2, ease: "none",
      scrollTrigger: { trigger: sectionRef.current, start: "top bottom", end: "bottom top", scrub: 0.75 },
    });
  }, { scope: sectionRef, dependencies: [reducedMotion] });

  useEffect(() => {
    if (!selectedDomain) return;
    closeBtnRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedDomain(null);
        lastTriggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedDomain]);

  const { researchAtlas } = sasmiraContent;

  return (
    <section id="research-atlas" ref={sectionRef} aria-labelledby="atlas-heading" className="relative w-full min-h-[92svh] lg:min-h-[105svh] bg-[var(--scientific-midnight)] text-[var(--hero-text-primary)] py-24 sm:py-32 lg:py-36 overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          ref={bgRef}
          className="absolute inset-[-4%] will-change-transform"
          style={{
            maskImage: "radial-gradient(ellipse 72% 48% at 62% 56%, #000 15%, rgba(0,0,0,0.45) 58%, transparent 90%)",
            WebkitMaskImage: "radial-gradient(ellipse 72% 48% at 62% 56%, #000 15%, rgba(0,0,0,0.45) 58%, transparent 90%)",
          }}
        >
          <img src={researchAtlas.backdropImage} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover object-center opacity-40 contrast-[1.12]" />
        </div>
        <div className="absolute inset-0" style={{ background: "linear-gradient(100deg, rgba(8,15,20,0.96) 0%, rgba(16,28,36,0.82) 40%, rgba(16,28,36,0.5) 100%)" }} />
      </div>

      <SectionThreadConnector variant="dark" pathD="M 720 0 C 720 55, 860 110, 960 180 C 1020 220, 920 250, 720 260" />

      <div className="mx-auto relative z-10" style={{ maxWidth: "var(--grid-max-width)", paddingLeft: "var(--grid-margin)", paddingRight: "var(--grid-margin)" }}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[var(--heritage-stone)] mb-5">{researchAtlas.eyebrow}</p>
            <h2 id="atlas-heading" className="font-display text-[clamp(46px,6.2vw,88px)] leading-[0.94] tracking-[-0.03em] text-[var(--hero-text-primary)] m-0">
              A universe of <span className="italic block text-[var(--archival-ivory)]">discovery.</span>
            </h2>
            <p className="mt-6 text-[15.5px] sm:text-[16.5px] leading-[1.65] text-[var(--hero-text-secondary)] max-w-md">{researchAtlas.description}</p>
            <p className="mt-6 font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[var(--titanium-silver)]">SELECT A RESEARCH DOMAIN TO INSPECT VERIFIED WORK</p>
          </div>

          <div className="hidden md:block lg:col-span-7 relative min-h-[500px] lg:min-h-[560px]">
            <AtlasTextileField />
            {researchAtlas.domains.map((domain) => {
              const isSelected = selectedDomain?.id === domain.id;
              return (
                <div key={domain.id} style={{ top: domain.position.top, left: domain.position.left }} className="absolute z-10 -translate-x-1/2 -translate-y-1/2 max-w-[240px]">
                  <button
                    type="button"
                    onClick={(event) => { lastTriggerRef.current = event.currentTarget; setSelectedDomain(domain); }}
                    aria-expanded={isSelected}
                    className="group text-left flex items-start gap-3 bg-transparent border-0 p-2 focus-visible:outline-offset-4 cursor-pointer"
                  >
                    <span className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full transition-transform duration-200 group-hover:scale-125 ${isSelected ? "bg-[var(--archival-ivory)] ring-4 ring-[rgba(237,230,218,0.28)]" : "bg-[var(--heritage-stone)] ring-4 ring-[rgba(196,181,157,0.18)]"}`} />
                    <span className="block border-l border-[var(--technical-line)] pl-3">
                      <span className="block font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[var(--titanium-silver)]">{domain.number} · {domain.category}</span>
                      <span className="block font-display text-2xl lg:text-[28px] leading-[1.08] text-[var(--hero-text-primary)] group-hover:text-[var(--archival-ivory)] transition-colors">{domain.title}</span>
                      <span className="mt-1 block text-[12.5px] leading-[1.45] text-[var(--hero-text-secondary)]">{domain.shortDesc}</span>
                    </span>
                  </button>
                </div>
              );
            })}
          </div>

          <div className="md:hidden flex flex-col divide-y divide-[var(--dark-border)] border-y border-[var(--dark-border)]">
            {researchAtlas.domains.map((domain) => (
              <button
                key={domain.id}
                type="button"
                onClick={(event) => { lastTriggerRef.current = event.currentTarget; setSelectedDomain(domain); }}
                className="flex items-center justify-between py-4 text-left bg-transparent border-0 text-[var(--hero-text-primary)]"
              >
                <span>
                  <span className="block font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[var(--heritage-stone)]">{domain.number} · {domain.category}</span>
                  <span className="block font-display text-3xl mt-0.5">{domain.title}</span>
                </span>
                <span aria-hidden="true" className="font-mono-tech text-sm text-[var(--archival-ivory)]">↗</span>
              </button>
            ))}
          </div>
        </div>

        {selectedDomain && (
          <div role="dialog" aria-modal="false" aria-label={`${selectedDomain.title} research details`} className="mt-12 border border-[var(--dark-border)] bg-[rgba(8,15,20,0.92)] p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-5 overflow-hidden border border-[var(--dark-border)]">
              <img src={selectedDomain.image} alt={selectedDomain.imageAlt} className="w-full aspect-[16/10] object-cover" />
            </div>
            <div className="md:col-span-7 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono-tech text-[10.5px] tracking-[0.16em] uppercase text-[var(--heritage-stone)]">{selectedDomain.number} · {selectedDomain.category}</span>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => { setSelectedDomain(null); lastTriggerRef.current?.focus(); }}
                  aria-label="Close research panel"
                  className="h-9 px-3 border border-[var(--dark-border)] font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[var(--archival-ivory)] hover:bg-[var(--archival-ivory)] hover:text-[var(--carbon-black)] transition-colors cursor-pointer"
                >Close ×</button>
              </div>
              <h3 className="font-display text-3xl sm:text-4xl text-[var(--hero-text-primary)] m-0">{selectedDomain.title}</h3>
              <p className="text-[15px] leading-[1.6] text-[var(--hero-text-secondary)] m-0">{selectedDomain.objective}</p>
              <a href={selectedDomain.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex self-start items-center gap-2 border border-[var(--archival-ivory)] px-5 py-2.5 text-[13px] font-medium text-[var(--archival-ivory)] hover:bg-[var(--archival-ivory)] hover:text-[var(--carbon-black)] transition-colors">View official SASMIRA domain <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
