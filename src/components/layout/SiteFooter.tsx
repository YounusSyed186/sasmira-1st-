import React from "react";
import { heroAssets } from "@/lib/assets/heroAssets";
import { sasmiraContent } from "@/lib/content/sasmiraContent";

export function SiteFooter() {
  const { institution } = sasmiraContent;

  return (
    <footer className="w-full bg-[#060C10] text-[var(--hero-text-secondary)] border-t border-[var(--dark-border)]">
      <div
        className="mx-auto py-16 sm:py-20"
        style={{
          maxWidth: "var(--grid-max-width)",
          paddingLeft: "var(--grid-margin)",
          paddingRight: "var(--grid-margin)",
        }}
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[var(--dark-border)]">
          {/* Institutional Identity */}
          <div className="md:col-span-5">
            <img
              src={heroAssets.branding.wordmarkLight}
              alt="SASMIRA"
              width={142}
              height={30}
              className="h-8 w-auto object-contain"
            />
            <p className="mt-4 text-[14px] leading-[1.6] text-[var(--hero-text-primary)] max-w-sm m-0">
              {institution.fullName}
            </p>
            <p className="mt-1.5 font-mono-tech text-[10.5px] tracking-[0.12em] uppercase text-[var(--heritage-stone)] m-0">
              {institution.recognition}
            </p>
          </div>

          {/* Quick Institutional Links */}
          <div className="md:col-span-3">
            <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[var(--titanium-silver)] mb-4">
              INSTITUTIONAL INDEX
            </p>
            <ul className="list-none m-0 p-0 flex flex-col gap-2.5 text-[13.5px]">
              <li>
                <a href="#research-atlas" className="hover:text-[var(--archival-ivory)] transition-colors">
                  Research Atlas
                </a>
              </li>
              <li>
                <a href="#laboratories" className="hover:text-[var(--archival-ivory)] transition-colors">
                  Testing Laboratories
                </a>
              </li>
              <li>
                <a href="#heritage-archive" className="hover:text-[var(--archival-ivory)] transition-colors">
                  Heritage Archive
                </a>
              </li>
              <li>
                <a href="#education" className="hover:text-[var(--archival-ivory)] transition-colors">
                  Education &amp; Institutes
                </a>
              </li>
              <li>
                <a href="#research-journal" className="hover:text-[var(--archival-ivory)] transition-colors">
                  Publications &amp; Reports
                </a>
              </li>
            </ul>
          </div>

          {/* Verified Contact Details */}
          <div className="md:col-span-4">
            <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[var(--titanium-silver)] mb-4">
              OFFICIAL CONTACT
            </p>
            <address className="not-italic text-[13.5px] leading-[1.7] flex flex-col gap-1.5">
              <span>{institution.address}</span>
              <a
                href="tel:+912269776000"
                className="text-[var(--archival-ivory)] hover:text-[var(--heritage-stone)] transition-colors w-fit"
              >
                {institution.phone}
              </a>
              <a
                href={`mailto:${institution.email}`}
                className="text-[var(--archival-ivory)] hover:text-[var(--heritage-stone)] transition-colors w-fit"
              >
                {institution.email}
              </a>
              <a
                href={institution.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 font-mono-tech text-[11px] tracking-[0.12em] uppercase text-[var(--heritage-stone)] hover:text-[var(--archival-ivory)] transition-colors w-fit"
              >
                <span>sasmira.org</span>
                <span aria-hidden="true">↗</span>
              </a>
            </address>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono-tech text-[10.5px] tracking-[0.12em] uppercase text-[rgba(166,181,189,0.65)]">
          <span>© {new Date().getFullYear()} SASMIRA. Established 1950.</span>
          <span>Scientific Research · Testing · Technology Transfer · Education</span>
        </div>
      </div>
    </footer>
  );
}
