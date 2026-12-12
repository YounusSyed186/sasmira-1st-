import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { HeroSection } from "@/components/sections/hero/HeroSection";
import { HeritageSection } from "@/components/landing/heritage/HeritageSection";
import { ResearchAtlasSection } from "@/components/sections/research-atlas/ResearchAtlasSection";
import { LaboratoriesSection } from "@/components/sections/laboratories/LaboratoriesSection";
import { HeritageArchiveSection } from "@/components/sections/heritage/HeritageArchiveSection";
import { ResearchApplicationsSection } from "@/components/sections/applications/ResearchApplicationsSection";
import { EducationSection } from "@/components/sections/education/EducationSection";
import { InstitutionalImpactSection } from "@/components/sections/impact/InstitutionalImpactSection";
import { ResearchJournalSection } from "@/components/sections/journal/ResearchJournalSection";
import { CollaborationSection } from "@/components/sections/collaboration/CollaborationSection";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <HeroSection />
        <HeritageSection />
        <ResearchAtlasSection />
        <LaboratoriesSection />
        <HeritageArchiveSection />
        <ResearchApplicationsSection />
        <EducationSection />
        <InstitutionalImpactSection />
        <ResearchJournalSection />
        <CollaborationSection />
      </main>
      <SiteFooter />
    </>
  );
}

