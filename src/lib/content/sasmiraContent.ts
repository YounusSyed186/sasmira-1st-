export interface ResearchDomain {
  id: string;
  number: string;
  title: string;
  category: string;
  shortDesc: string;
  objective: string;
  image: string;
  imageAlt: string;
  sourceUrl: string;
  position: { top: string; left: string };
}

export interface TestingCategory {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  sourceUrl: string;
}

export interface HeritageMilestone {
  year: string;
  era: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface ApplicationChapter {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  isConceptual?: boolean;
  sourceUrl: string;
}

export interface EducationInstitution {
  name: string;
  acronym: string;
  focus: string;
  href: string;
}

export interface JournalEntry {
  id: string;
  title: string;
  category: string;
  publishedAt?: string;
  excerpt: string;
  image?: string;
  imageAlt?: string;
  sourceUrl: string;
  verified: boolean;
}

export const sasmiraContent = {
  institution: {
    name: "SASMIRA",
    fullName: "The Synthetic & Art Silk Mills' Research Association",
    recognition: "Approved Body of the Ministry of Textiles, Government of India",
    address: "SASMIRA Marg, Worli, Mumbai — 400030, Maharashtra, India",
    phone: "+91 22 6977 6000",
    email: "info@sasmira.org",
    officialUrl: "https://sasmira.org/",
  },
  manifesto: {
    eyebrow: "02 / OUR PURPOSE",
    statements: ["We investigate.", "We innovate.", "We transform."],
    copy: "Since 1950, SASMIRA has advanced scientific knowledge in textiles through research, testing, technological development and education, translating discovery into practical industrial progress.",
    ctaLabel: "Discover our institution",
    ctaHref: "https://sasmira.org/about-us/",
    buildingImage: "/assets/sasmira/optimized/sasmira-building-archival.webp",
    buildingAlt: "SASMIRA headquarters building at Worli, Mumbai",
    hoverImages: {
      investigate: {
        src: "/assets/sasmira/optimized/lab-researchers.webp",
        alt: "SASMIRA researchers conducting analytical laboratory work",
      },
      innovate: {
        src: "/assets/sasmira/optimized/lab-knitting-cylinder.webp",
        alt: "Precision circular knitting cylinder at SASMIRA",
      },
      transform: {
        src: "/assets/sasmira/optimized/agro-shadenet-field.webp",
        alt: "SASMIRA agrotextile shade-net field demonstration",
      },
    },
  },
  researchAtlas: {
    eyebrow: "03 / OUR RESEARCH ATLAS",
    heading: "A universe of discovery.",
    description:
      "As a Centre of Excellence and national textile research association, SASMIRA investigates engineered fibres, functional structures, and sustainable material systems.",
    backdropImage: "/assets/sasmira/textures/generated/macro-textile-weave-enhanced.webp",
    domains: [
      {
        id: "agrotextiles",
        number: "01",
        title: "Agrotextiles",
        category: "COE AGROTECH",
        shortDesc: "Climate-smart shade nets, crop covers & resource-efficient agricultural textiles.",
        objective:
          "Developing UV-stabilized, energy-responsive agrotextile structures through SASMIRA's Centre of Excellence for Agrotech and field demonstration centres.",
        image: "/assets/sasmira/optimized/agro-shadenet-field.webp",
        imageAlt: "SASMIRA Agrotextile Shade-Net Demonstration Centre",
        sourceUrl: "https://sasmira.org/agrotextiles-product-development/",
        position: { top: "16%", left: "24%" },
      },
      {
        id: "technical-textiles",
        number: "02",
        title: "Technical Textiles",
        category: "ENGINEERED SYSTEMS",
        shortDesc: "3D engineered fabrics, multi-layer composites & high-performance structures.",
        objective:
          "Advancing technical textile prototyping across knitting, circular weaving, nonwoven needle-punching, and blown-film extrusion lines.",
        image: "/assets/sasmira/optimized/research-knitting-creel.webp",
        imageAlt: "SASMIRA researcher operating circular knitting and creel assembly",
        sourceUrl: "https://sasmira.org/textiles-product-development/",
        position: { top: "54%", left: "28%" },
      },
      {
        id: "functional-materials",
        number: "03",
        title: "Functional & Smart Materials",
        category: "MATERIAL SCIENCE",
        shortDesc: "Responsive, protective & value-added textile finishes.",
        objective:
          "Synthesizing antimicrobial, flame-retardant, and barrier coatings validated in SASMIRA's chemical and microbiological laboratories.",
        image: "/assets/sasmira/optimized/lab-knitting-cylinder.webp",
        imageAlt: "Precision filament feed on circular knitting instrumentation",
        sourceUrl: "https://sasmira.org/completed-projects/",
        position: { top: "76%", left: "72%" },
      },
      {
        id: "sustainability",
        number: "04",
        title: "Sustainable Systems",
        category: "CIRCULAR RESEARCH",
        shortDesc: "Low-impact processing, biodegradable polymers & resource recovery.",
        objective:
          "Researching circular textile pathways, effluent-conscious dyeing, and bio-based fibre applications for long-term industrial resilience.",
        image: "/assets/sasmira/optimized/agro-blown-film.webp",
        imageAlt: "Blown film polymer processing line at SASMIRA",
        sourceUrl: "https://sasmira.org/completed-projects/",
        position: { top: "24%", left: "76%" },
      },
    ] as ResearchDomain[],
  },
  laboratories: {
    eyebrow: "04 / INSIDE THE LABORATORY",
    heading: "The science of precision.",
    description:
      "A2LA and NABL accredited laboratories equipped with standardized instrumentation for reliable testing, characterization, and industrial compliance.",
    accreditationNote: "A2LA & NABL Accredited Testing Laboratory · Approved Body of the Ministry of Textiles, Govt. of India",
    categories: [
      {
        id: "chemical",
        number: "01",
        title: "Chemical Testing",
        subtitle: "COMPOSITION · SAFETY · COMPLIANCE",
        description:
          "Quantitative fibre composition, restricted substance screening, colourfastness, and chemical characterization conducted under strict analytical protocols.",
        image: "/assets/sasmira/optimized/lab-researchers.webp",
        imageAlt: "SASMIRA laboratory researchers performing chemical testing with glassware and pipettes",
        sourceUrl: "https://sasmira.org/testing-services/",
      },
      {
        id: "mechanical",
        number: "02",
        title: "Mechanical Testing",
        subtitle: "STRENGTH · DURABILITY · PERFORMANCE",
        description:
          "Tensile, tear, bursting strength, abrasion resistance, and dimensional stability evaluation for apparel, technical, and agrotextile substrates.",
        image: "/assets/sasmira/optimized/lab-knitting-cylinder.webp",
        imageAlt: "Precision textile testing and circular knitting cylinder assembly at SASMIRA",
        sourceUrl: "https://sasmira.org/testing-services/",
      },
      {
        id: "analytical",
        number: "03",
        title: "Analytical & Instrumentation",
        subtitle: "STRUCTURE · CHARACTERIZATION · MATERIALS",
        description:
          "Thermal, spectroscopic, and microscopic material characterization supporting R&D, failure analysis, and industrial consultancy.",
        image: "/assets/sasmira/optimized/machinery-nonwoven-dilo.webp",
        imageAlt: "SASMIRA industrial nonwoven and analytical testing machinery",
        sourceUrl: "https://sasmira.org/list-of-instruments/",
      },
      {
        id: "microbiology",
        number: "04",
        title: "Microbiology & Bio-Safety",
        subtitle: "ANTIMICROBIAL · HYGIENE · BIO-SAFETY",
        description:
          "Standardized antimicrobial efficacy, fungal resistance, and hygienic textile evaluation for medical and protective applications.",
        image: "/assets/sasmira/optimized/research-knitting-creel.webp",
        imageAlt: "SASMIRA research facility and textile evaluation equipment",
        sourceUrl: "https://sasmira.org/testing-services/",
      },
    ] as TestingCategory[],
  },
  heritage: {
    eyebrow: "05 / OUR HERITAGE",
    heading: "A legacy of scientific progress.",
    anniversaryImage: "/assets/sasmira/optimized/sasmira-75-anniversary.webp",
    anniversaryAlt: "SASMIRA 75 Years Celebration — Amrit Mahotsav official emblem",
    milestones: [
      {
        year: "1950",
        era: "FOUNDATION",
        title: "SASMIRA Established in Mumbai",
        description:
          "Founded in 1950 by the synthetic and art silk textile industry with support from the Government of India to pioneer indigenous scientific textile research.",
        image: "/assets/sasmira/optimized/sasmira-building-archival.webp",
        imageAlt: "SASMIRA institutional building at Worli, Mumbai",
      },
      {
        year: "1970s",
        era: "EXPANSION",
        title: "Expanded Research & Accredited Testing",
        description:
          "Broadened analytical testing laboratories, pilot spinning and weaving facilities, and technical consultancy services for India's growing man-made fibre sector.",
        image: "/assets/sasmira/optimized/machinery-ring-frame.webp",
        imageAlt: "SASMIRA ring frame spinning and yarn testing equipment",
      },
      {
        year: "1990s",
        era: "COLLABORATION",
        title: "Industry & Academic Integration",
        description:
          "Strengthened technology transfer, specialized instrumentation, and formal technical education programmes to train industry-ready textile professionals.",
        image: "/assets/sasmira/optimized/sasmira-headquarters.webp",
        imageAlt: "SASMIRA Worli campus headquarters",
      },
      {
        year: "2010s",
        era: "SPECIALIZATION",
        title: "Centre of Excellence for Agrotech",
        description:
          "Designated as a Centre of Excellence for Agrotextiles, establishing dedicated product development lines and regional field demonstration centres.",
        image: "/assets/sasmira/optimized/agro-shadenet-field.webp",
        imageAlt: "SASMIRA Agrotextile demonstration centre field installation",
      },
      {
        year: "TODAY",
        era: "75+ YEARS",
        title: "Leading Textile Research & Education",
        description:
          "Celebrating over 75 years of scientific discovery, 600+ publications, 20+ patents, and enduring partnerships across research, testing, and higher education.",
        image: "/assets/sasmira/optimized/sasmira-campus-entrance.webp",
        imageAlt: "SASMIRA Worli campus entrance displaying accredited labs and institutes",
      },
    ] as HeritageMilestone[],
  },
  applications: {
    eyebrow: "06 / FROM RESEARCH TO SOCIETY",
    heading: "Research that lives in the real world.",
    description:
      "Translating laboratory discovery into practical, scalable, and impactful textile systems across agriculture, industry, and engineered environments.",
    chapters: [
      {
        id: "agro",
        number: "01",
        title: "Agrotextiles",
        subtitle: "CROP PROTECTION · SHADE NETS · RESOURCE USE",
        description:
          "Field-validated shade nets, crop covers, and mulch textiles engineered to improve agricultural resilience and water efficiency.",
        image: "/assets/sasmira/optimized/agro-shadenet-field.webp",
        imageAlt: "SASMIRA Agrotextile shade-net field demonstration",
        sourceUrl: "https://sasmira.org/agrotextiles-product-development/",
      },
      {
        id: "technical",
        number: "02",
        title: "Technical & Protective Textiles",
        subtitle: "STRENGTH · BARRIER · PERFORMANCE",
        description:
          "Engineered woven, knitted, and nonwoven substrates tested for demanding industrial, protective, and structural applications.",
        image: "/assets/sasmira/optimized/machinery-nonwoven-dilo.webp",
        imageAlt: "Nonwoven technical textile manufacturing equipment at SASMIRA",
        sourceUrl: "https://sasmira.org/textiles-product-development/",
      },
      {
        id: "industrial",
        number: "03",
        title: "Industrial & Polymer Processing",
        subtitle: "EXTRUSION · FILAMENTS · SCALE-UP",
        description:
          "Pilot-scale blown film, tape yarn, and precision winding systems enabling industry partners to validate new formulations before commercial production.",
        image: "/assets/sasmira/optimized/agro-blown-film.webp",
        imageAlt: "Blown film extrusion line at SASMIRA",
        sourceUrl: "https://sasmira.org/technical-consultancy-services/",
      },
      {
        id: "sustainable",
        number: "04",
        title: "Sustainable Material Systems",
        subtitle: "CIRCULARITY · BIO-POLYMERS · LONGEVITY",
        description:
          "Conceptual and laboratory-driven exploration of recyclable polymers and low-impact textile architectures.",
        image: "/assets/sasmira/textures/generated/macro-textile-weave-enhanced.webp",
        imageAlt: "Conceptual macro visualization of engineered interwoven textile filaments",
        isConceptual: true,
        sourceUrl: "https://sasmira.org/completed-projects/",
      },
    ] as ApplicationChapter[],
  },
  education: {
    eyebrow: "07 / EDUCATION AT SASMIRA",
    heading: "Engineering the next generation.",
    description:
      "Connecting scientific knowledge, hands-on laboratory training, and industry-focused education to nurture the professionals shaping tomorrow's textile and management ecosystems.",
    primaryImage: "/assets/sasmira/optimized/research-knitting-creel.webp",
    primaryAlt: "Hands-on textile engineering and circular knitting instruction at SASMIRA",
    secondaryImage: "/assets/sasmira/optimized/sasmira-campus-entrance.webp",
    secondaryAlt: "SASMIRA Worli campus entrance and institutes directory",
    campusImage: "/assets/sasmira/optimized/sasmira-campus-entrance.webp",
    campusAlt: "SASMIRA campus entrance and educational institutes directory",
    institutions: [
      {
        name: "SASMIRA's Institute of Man-Made Textiles",
        acronym: "SIMMT",
        focus: "Diploma & technical education in man-made textile technology",
        href: "https://sasmira.org/about-us/",
      },
      {
        name: "SASMIRA's Institute of Management Studies & Research",
        acronym: "SIMSR",
        focus: "Postgraduate management studies & industrial leadership",
        href: "https://sasmira.org/about-us/",
      },
      {
        name: "SASMIRA's Institute of Design & Textiles",
        acronym: "SDT",
        focus: "Textile design, apparel engineering & creative technology",
        href: "https://sasmira.org/about-us/",
      },
      {
        name: "SASMIRA's Institute of Commerce and Science",
        acronym: "SICS",
        focus: "Undergraduate commerce, science & analytical foundations",
        href: "https://sasmira.org/about-us/",
      },
    ] as EducationInstitution[],
  },
  impact: {
    eyebrow: "08 / OUR IMPACT AT A GLANCE",
    heading: "The measure of progress.",
    stats: [
      { value: "75+", label: "Years of Heritage", note: "Established in 1950" },
      { value: "600+", label: "Research Publications", note: "Peer-reviewed & technical" },
      { value: "20+", label: "Unique Patents", note: "Textile & process innovation" },
      { value: "687+", label: "Industry Partners", note: "Consultancy & testing" },
    ],
    partners: [
      { name: "Tata", logo: "/assets/sasmira/partners/original/tata.png" },
      { name: "Reliance", logo: "/assets/sasmira/partners/original/reliance.png" },
      { name: "Aditya Birla", logo: "/assets/sasmira/partners/original/aditya.png" },
      { name: "Garware", logo: "/assets/sasmira/partners/original/garware.png" },
      { name: "Kusumgar", logo: "/assets/sasmira/partners/original/kusumgar.png" },
      { name: "Colourtex", logo: "/assets/sasmira/partners/original/colourtex.png" },
      { name: "Techfab India", logo: "/assets/sasmira/partners/original/techfab.png" },
    ],
  },
  journal: {
    eyebrow: "09 / KNOWLEDGE & DISCOVERY",
    heading: "The SASMIRA Journal.",
    featured: {
      id: "annual-report-2024-25",
      title: "SASMIRA Annual Report & Research Compendium (2024–25)",
      category: "INSTITUTIONAL REPORT",
      publishedAt: "2024–2025",
      excerpt:
        "Comprehensive overview of SASMIRA's R&D initiatives, Centre of Excellence for Agrotech milestones, accredited laboratory testing growth, and academic programmes.",
      image: "/assets/sasmira/optimized/research-knitting-creel.webp",
      imageAlt: "SASMIRA research engineer inspecting circular knitting instrumentation",
      sourceUrl: "https://sasmira.org/wp-content/uploads/2026/05/SASMIRA-Annual-Report-2024-25.pdf",
      verified: true,
    } as JournalEntry,
    entries: [
      {
        id: "testing-brochure",
        title: "A2LA & NABL Accredited Testing Services Directory",
        category: "LABORATORY STANDARDS",
        publishedAt: "2026",
        excerpt:
          "Verified scope of mechanical, chemical, analytical, and microbiological textile testing services.",
        sourceUrl: "https://sasmira.org/wp-content/uploads/2026/01/SASMIRA-New-Testing-Brochure.pdf",
        verified: true,
      },
      {
        id: "agrotech-concept",
        title: "Protective Agrotextiles & Ready-Reckoner for Shade Nets",
        category: "COE AGROTECH",
        publishedAt: "2026",
        excerpt:
          "Technical guidance on protective agrotextile selection, crop covers, and shade-net specifications.",
        sourceUrl: "https://sasmira.org/agrotextiles-product-development/",
        verified: true,
      },
    ] as JournalEntry[],
    resources: [
      {
        label: "List of Testing Equipments",
        href: "https://sasmira.org/wp-content/uploads/2026/05/List-of-Testing-Equipments.pdf",
      },
      {
        label: "Completed Research Projects",
        href: "https://sasmira.org/completed-projects/",
      },
      {
        label: "Technical Consultancy Services",
        href: "https://sasmira.org/technical-consultancy-services/",
      },
      {
        label: "Ordinary Membership Information",
        href: "https://sasmira.org/wp-content/uploads/2026/05/SASMIRA_Ordinary-Membership-Form.pdf",
      },
    ],
  },
  collaboration: {
    heading: "The future is a work in progress.",
    description:
      "Collaborate with SASMIRA for research, accredited testing, industrial solutions and educational opportunities that shape a stronger textile ecosystem.",
    backdropImage: "/assets/sasmira/optimized/closing-weave-landscape.webp",
    pathways: [
      {
        title: "Research Collaboration",
        detail: "Joint R&D, sponsored material development & technology transfer",
        href: "https://sasmira.org/completed-projects/",
      },
      {
        title: "Testing Enquiry",
        detail: "A2LA & NABL accredited mechanical, chemical & analytical testing",
        href: "https://sasmira.org/testing-services/",
      },
      {
        title: "Industrial Partnership",
        detail: "Pilot-scale prototyping, technical consultancy & instrumentation",
        href: "https://sasmira.org/technical-consultancy-services/",
      },
      {
        title: "Educational Opportunities",
        detail: "Degree, diploma & management programmes at SASMIRA Mumbai",
        href: "https://sasmira.org/about-us/",
      },
    ],
  },
} as const;
