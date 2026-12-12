"use client";

import React, { useEffect, useRef, useState } from "react";
import { heroAssets } from "@/lib/assets/heroAssets";
import { DesktopNavigation } from "./DesktopNavigation";
import { MobileNavigation } from "./MobileNavigation";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
          scrolled
            ? "bg-[rgba(16,28,36,0.9)] backdrop-blur-md border-b border-[var(--subtle-border)]"
            : "bg-transparent border-b border-[rgba(237,230,218,0.1)]"
        }`}
      >
        <div
          className="mx-auto flex items-center justify-between"
          style={{
            maxWidth: "var(--grid-max-width)",
            height: "var(--header-height)",
            paddingLeft: "var(--grid-margin)",
            paddingRight: "var(--grid-margin)",
          }}
        >
          <a
            href="#hero-top"
            className="flex items-center gap-3.5 sm:gap-4 group focus-visible:outline-offset-4"
            aria-label="SASMIRA — The Synthetic and Art Silk Mills Research Association, Home"
          >
            <img
              src={heroAssets.branding.wordmarkLight}
              alt="SASMIRA"
              width={142}
              height={30}
              className="h-7 sm:h-8 lg:h-9 w-auto object-contain select-none"
            />
            <span aria-hidden="true" className="hidden sm:block h-7 w-px bg-[var(--subtle-border)]" />
            <span className="hidden sm:flex flex-col font-mono-tech text-[9px] leading-[1.35] tracking-[0.14em] uppercase text-[var(--titanium-silver)] max-w-[230px]">
              <span className="text-[var(--archival-ivory)]">The Synthetic &amp; Art Silk Mills&apos;</span>
              <span className="text-[var(--heritage-stone)]">Research Association · Est. 1950</span>
            </span>
          </a>

          <DesktopNavigation />

          <div className="flex items-center gap-3">
            <a
              href="#collaboration"
              className="hidden sm:inline-flex h-10 items-center gap-2 border border-[rgba(237,230,218,0.32)] px-4 lg:px-5 text-[12.5px] font-medium tracking-[0.03em] text-[var(--archival-ivory)] hover:bg-[var(--archival-ivory)] hover:text-[var(--carbon-black)] hover:border-[var(--archival-ivory)] transition-colors duration-250 group"
            >
              <span>Connect</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-250 group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
              >
                ↗
              </span>
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              className="lg:hidden inline-flex h-11 min-w-[44px] items-center justify-center border border-[rgba(237,230,218,0.28)] px-3.5 font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[var(--archival-ivory)] hover:bg-[var(--archival-ivory)] hover:text-[var(--carbon-black)] transition-colors duration-200"
            >
              Menu
            </button>
          </div>
        </div>
      </header>

      <MobileNavigation
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        returnFocusRef={menuButtonRef}
      />
    </>
  );
}

