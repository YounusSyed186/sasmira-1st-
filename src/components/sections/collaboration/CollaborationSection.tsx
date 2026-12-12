"use client";

import React from "react";
import { sasmiraContent } from "@/lib/content/sasmiraContent";
import { SectionThreadConnector } from "@/components/visual/SectionThreadConnector";

export function CollaborationSection() {
  const { collaboration } = sasmiraContent;

  return (
    <section
      id="collaboration"
      aria-labelledby="collaboration-heading"
      className="relative w-full bg-[var(--hero-deep-shadow)] text-[var(--hero-text-primary)] py-28 sm:py-36 lg:py-44 overflow-hidden"
    >
      {/* Closing Woven Landscape Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src={collaboration.backdropImage}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-right opacity-55"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(95deg, rgba(8,15,20,0.92) 0%, rgba(16,28,36,0.72) 55%, rgba(8,15,20,0.45) 100%)",
          }}
        />
      </div>

      {/* Research Thread Converging Into Woven Landscape */}
      <SectionThreadConnector
        variant="dark"
        pathD="M 720 0 C 720 65, 820 120, 960 190 C 1060 240, 1180 255, 1320 260"
      />

      <div
        className="mx-auto relative z-10"
        style={{
          maxWidth: "var(--grid-max-width)",
          paddingLeft: "var(--grid-margin)",
          paddingRight: "var(--grid-margin)",
        }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-end">
          <div className="lg:col-span-6">
            <p className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[var(--heritage-stone)] mb-5">
              10 / COLLABORATION &amp; ENQUIRY
            </p>
            <h2
              id="collaboration-heading"
              className="font-display text-[clamp(46px,6.4vw,92px)] leading-[0.93] tracking-[-0.03em] text-[var(--hero-text-primary)] m-0"
            >
              The future is a{" "}
              <span className="italic block text-[var(--archival-ivory)]">
                work in progress.
              </span>
            </h2>
            <p className="mt-6 text-[15.5px] sm:text-[17px] leading-[1.65] text-[var(--hero-text-secondary)] max-w-lg m-0">
              {collaboration.description}
            </p>
          </div>

          {/* Architectural Directory of 4 Enquiry Pathways */}
          <div className="lg:col-span-6">
            <div className="divide-y divide-[var(--dark-border)] border-y border-[var(--dark-border)]">
              {collaboration.pathways.map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 py-5 text-[var(--hero-text-primary)] hover:text-[var(--archival-ivory)] transition-colors"
                >
                  <div>
                    <span className="block font-display text-2xl sm:text-3xl leading-[1.1]">
                      {item.title}
                    </span>
                    <span className="mt-1 block text-[13.5px] text-[var(--hero-text-secondary)]">
                      {item.detail}
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className="shrink-0 inline-flex h-10 w-10 items-center justify-center border border-[var(--dark-border)] font-mono-tech text-sm group-hover:bg-[var(--archival-ivory)] group-hover:text-[var(--carbon-black)] group-hover:border-[var(--archival-ivory)] transition-colors"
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
