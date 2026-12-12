export interface HeritageHighlightItem {
  id: string;
  icon: "building" | "microscope" | "layers" | "leaf";
  title: string;
  description: string;
}

export const heritageSectionData = {
  label: "OUR JOURNEY",
  headlineLines: [
    { text: "A Heritage in Textiles.", italic: false },
    { text: "A Platform for Innovation.", italic: false },
    { text: "A Catalyst for Transformation.", italic: true },
  ],
  introduction:
    "SASMIRA (The Synthetic & Art Silk Mills’ Research Association) is a premier textile research and development institution, combining decades of industry heritage with modern science, innovation and sustainability to transform the textile ecosystem.",
  architecture: {
    desktopSrc: "/images/heritage/sasmira-architecture.webp",
    mobileSrc: "/images/heritage/sasmira-architecture-mobile.webp",
    alt: "Sepia-toned artistic interpretation of the SASMIRA institute building in Mumbai",
  },
  highlights: [
    {
      id: "heritage",
      icon: "building",
      title: "75+ Years",
      description: "OF TEXTILE EXCELLENCE",
    },
    {
      id: "research",
      icon: "microscope",
      title: "Research-led",
      description: "INNOVATION & DEVELOPMENT",
    },
    {
      id: "solutions",
      icon: "layers",
      title: "End-to-End",
      description: "TEXTILE SOLUTIONS & TESTING",
    },
    {
      id: "sustainability",
      icon: "leaf",
      title: "Sustainable",
      description: "& FUTURE-READY TEXTILES",
    },
  ] as HeritageHighlightItem[],
} as const;
