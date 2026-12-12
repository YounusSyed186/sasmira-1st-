"use client";

import React, { useEffect, useRef } from "react";
import { NAV_ITEMS } from "./DesktopNavigation";

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
  returnFocusRef: React.RefObject<HTMLButtonElement | null>;
}

export function MobileNavigation({
  isOpen,
  onClose,
  returnFocusRef,
}: MobileNavigationProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    closeButtonRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        returnFocusRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose, returnFocusRef]);

  if (!isOpen) return null;

  return (
    <div
      id="mobile-navigation-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[var(--scientific-midnight)] text-[var(--hero-text-primary)] px-6 py-6 sm:px-10"
    >
      <div className="flex items-center justify-between border-b border-[var(--subtle-border)] pb-5">
        <span className="font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[var(--heritage-stone)]">
          SASMIRA — EST. 1950
        </span>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={() => {
            onClose();
            returnFocusRef.current?.focus();
          }}
          aria-label="Close navigation menu"
          className="inline-flex h-11 min-w-[44px] items-center justify-center border border-[var(--subtle-border)] px-4 font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[var(--archival-ivory)] hover:bg-[var(--archival-ivory)] hover:text-[var(--carbon-black)] transition-colors duration-200"
        >
          Close ✕
        </button>
      </div>

      <nav aria-label="Mobile primary navigation" className="my-auto py-8">
        <ul className="flex flex-col divide-y divide-[var(--subtle-border)] list-none m-0 p-0">
          {NAV_ITEMS.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                onClick={onClose}
                className="group flex items-baseline justify-between py-4 text-[var(--hero-text-primary)] hover:text-[var(--heritage-stone)] transition-colors duration-200"
              >
                <span className="font-display text-4xl sm:text-5xl tracking-[-0.02em]">
                  {item.label}
                </span>
                <span className="font-mono-tech text-xs tracking-[0.14em] text-[var(--titanium-silver)]">
                  {item.number}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="border-t border-[var(--subtle-border)] pt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-xs text-[var(--hero-text-secondary)] leading-relaxed">
          <p className="m-0 font-medium text-[var(--archival-ivory)]">
            The Synthetic &amp; Art Silk Mills&apos; Research Association
          </p>
          <p className="m-0">SASMIRA Marg, Worli, Mumbai — 400030</p>
        </div>
        <a
          href="#collaboration"
          onClick={onClose}
          className="inline-flex h-11 items-center justify-center border border-[var(--archival-ivory)] px-5 text-xs font-medium tracking-[0.04em] text-[var(--archival-ivory)] hover:bg-[var(--archival-ivory)] hover:text-[var(--carbon-black)] transition-colors duration-200"
        >
          Connect / Enquire ↗
        </a>
      </div>
    </div>
  );
}

