"use client";

import React from "react";
import { sasmiraContent } from "@/lib/content/sasmiraContent";

export function ResearchJournalSection() {
  const { journal } = sasmiraContent;

  return (
    <section
      id="research-journal"
      aria-labelledby="journal-heading"
      className="archival-transition-surface relative w-full text-[var(--carbon-black)] py-24 sm:py-32 lg:py-36 overflow-hidden border-t border-[var(--light-border)]"
    >
      <div
        className="mx-auto relative z-10"
        style={{
          maxWidth: "var(--grid-max-width)",
          paddingLeft: "var(--grid-margin)",
          paddingRight: "var(--grid-margin)",
        }}
      >
        <div className="mb-12 lg:mb-16">
          <p className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[rgba(25,27,28,0.62)] mb-4">
            {journal.eyebrow}
          </p>
          <h2
            id="journal-heading"
            className="font-display text-[clamp(44px,6vw,84px)] leading-[0.94] tracking-[-0.03em] text-[var(--carbon-black)] m-0"
          >
            The SASMIRA{" "}
            <span className="italic text-[var(--research-blue)]">Journal.</span>
          </h2>
        </div>

        {/* Magazine-style Editorial Hierarchy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Dominant Featured Institutional Publication */}
          <article className="lg:col-span-7 group border border-[var(--light-border)] bg-[var(--archival-ivory)]">
            <a
              href={journal.featured.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block overflow-hidden"
            >
              <img
                src={journal.featured.image}
                alt={journal.featured.imageAlt || journal.featured.title}
                loading="lazy"
                decoding="async"
                className="w-full aspect-[16/10] object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
              />
            </a>
            <div className="p-6 sm:p-8 border-t border-[var(--light-border)]">
              <div className="flex items-center gap-3 font-mono-tech text-[10px] tracking-[0.15em] uppercase text-[rgba(25,27,28,0.62)]">
                <span>{journal.featured.category}</span>
                <span>·</span>
                <span>{journal.featured.publishedAt}</span>
              </div>
              <h3 className="mt-3 font-display text-3xl sm:text-4xl leading-[1.08] text-[var(--carbon-black)] m-0">
                <a
                  href={journal.featured.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--research-blue)] transition-colors"
                >
                  {journal.featured.title}
                </a>
              </h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-[rgba(25,27,28,0.8)] m-0">
                {journal.featured.excerpt}
              </p>
              <a
                href={journal.featured.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.12em] uppercase text-[var(--carbon-black)] border-b border-[var(--carbon-black)] pb-1 hover:text-[var(--research-blue)] hover:border-[var(--research-blue)] transition-colors"
              >
                <span>Open Official PDF</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>

          {/* Right Column: Secondary Verified Entries & Resource Index */}
          <div className="lg:col-span-5 flex flex-col gap-10">
            <div className="divide-y divide-[var(--light-border)] border-y border-[var(--light-border)]">
              {journal.entries.map((entry) => (
                <article key={entry.id} className="py-6">
                  <div className="flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[rgba(25,27,28,0.58)]">
                    <span>{entry.category}</span>
                    {entry.publishedAt && (
                      <>
                        <span>·</span>
                        <span>{entry.publishedAt}</span>
                      </>
                    )}
                  </div>
                  <h3 className="mt-2 font-display text-2xl sm:text-[28px] leading-[1.12] m-0">
                    <a
                      href={entry.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--carbon-black)] hover:text-[var(--research-blue)] transition-colors"
                    >
                      {entry.title} ↗
                    </a>
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.55] text-[rgba(25,27,28,0.78)] m-0">
                    {entry.excerpt}
                  </p>
                </article>
              ))}
            </div>

            <div>
              <p className="font-mono-tech text-[10.5px] tracking-[0.16em] uppercase text-[rgba(25,27,28,0.62)] mb-4">
                INSTITUTIONAL RESOURCES &amp; PUBLICATIONS
              </p>
              <ul className="list-none m-0 p-0 divide-y divide-[var(--light-border)] border-y border-[var(--light-border)]">
                {journal.resources.map((res) => (
                  <li key={res.label}>
                    <a
                      href={res.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between py-3.5 text-[14px] font-medium text-[var(--carbon-black)] hover:text-[var(--research-blue)] transition-colors"
                    >
                      <span>{res.label}</span>
                      <span
                        aria-hidden="true"
                        className="font-mono-tech text-xs transition-transform duration-200 group-hover:translate-x-[3px] group-hover:-translate-y-[3px]"
                      >
                        ↗
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
