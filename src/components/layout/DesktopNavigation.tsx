"use client";

import React from "react";

export interface NavItem {
  label: string;
  href: string;
  number: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Research", href: "#research-atlas", number: "01" },
  { label: "Testing", href: "#laboratories", number: "02" },
  { label: "Industry", href: "#research-applications", number: "03" },
  { label: "Education", href: "#education", number: "04" },
  { label: "About", href: "#heritage-archive", number: "05" },
];

export function DesktopNavigation() {
  return (
    <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-8 xl:gap-10">
      <ul className="flex items-center gap-7 xl:gap-9 list-none m-0 p-0">
        {NAV_ITEMS.map((item) => (
          <li key={item.label}>
            <a
              href={item.href}
              className="nav-link-underline text-[13px] xl:text-[14px] font-medium tracking-[0.02em] text-[var(--hero-text-secondary)] hover:text-[var(--archival-ivory)] transition-colors duration-200"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
