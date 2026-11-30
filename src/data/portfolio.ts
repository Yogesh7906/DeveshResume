export interface NavItem {
  id: string;
  label: string;
  href: string;
  index: string;
}

export interface ExperienceItem {
  id: string;
  index: string;
  company: string;
  shortLabel: string;
  role: string;
  location: string;
  period: string;
  summary: string;
  responsibilities: readonly string[];
  visualDisclaimer: string;
  imageSrc: string;
  imageAlt: string;
  theme: "light" | "dark";
  tags: readonly string[];
  focusPhases: readonly {
    tabId: string;
    tabLabel: string;
    kicker: string;
    headline: string;
    steps: readonly { label: string; value: string }[];
  }[];
}

export interface SkillGroupItem {
  id: string;
  index: string;
  title: string;
  badge: string;
  statement: string;
  skills: readonly { name: string; note?: string }[];
  blueprint: {
    inputs: readonly string[];
    methodology: readonly string[];
    output: string;
  };
}

export interface MbaProjectItem {
  id: string;
  index: string;
  title: string;
  status: string;
  overview: string;
  objective: string;
  problemStatement: string;
  methodology: readonly string[];
  toolsUsed: readonly string[];
  keyActivities: readonly string[];
  expectedOutcomes: readonly string[];
  deliverables: readonly string[];
}

export interface EducationItem {
  id: string;
  index: string;
  institution: string;
  degree: string;
  specialization?: string;
  boardOrUniversity: string;
  period: string;
  highlight?: string;
  status: string;
}

export interface PlannedCertificationItem {
  id: string;
  index: string;
  title: string;
  provider: string;
  focus: string;
  status: "Recommended / Planned";
  completionNote: string;
}

export const SITE_METADATA = {
  name: "Devesh Kumar Badhotiya",
  firstName: "DEVESH",
  lastName: "BADHOTIYA",
  middleName: "KUMAR",
  role: "MBA Marketing · Pharmacy Graduate",
  roleUpper: "MBA MARKETING · B.PHARM",
  identityLine:
    "Devesh Kumar Badhotiya | MBA Marketing | Pharmacy Graduate | Healthcare & Pharmaceutical Marketing Enthusiast",
  location: "Mathura, Uttar Pradesh, India",
  locationWithPin: "Mathura, Uttar Pradesh, India · PIN 281006",
  locationUpper: "MATHURA, U.P., INDIA (281006)",
  heroIntro: "HELLO, I'M DEVESH.",
  heroSupporting:
    "Connecting Pharmaceutical Knowledge with Marketing Strategy, Consumer Insights and Business Growth.",
  email: "devesh9411854383@gmail.com",
  phone: "+91 9027678516",
  phoneHref: "tel:+919027678516",
  linkedin: "https://www.linkedin.com/in/devesh-kumar-415664254/",
  resumePath: "/Devesh-Kumar-Badhotiya-Resume.pdf",
  portraitSrc: "/images/devesh-portrait.jpg",
  portraitAlt: "Portrait of Devesh Kumar Badhotiya, MBA Marketing candidate and Pharmacy Graduate",
  copyrightYear: 2026,
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
  { id: "home", label: "Home", href: "#home", index: "00" },
  { id: "about", label: "About", href: "#about", index: "01" },
  { id: "experience", label: "Training", href: "#experience", index: "02" },
  { id: "expertise", label: "Marketing", href: "#expertise", index: "03" },
  { id: "projects", label: "Projects", href: "#projects", index: "04" },
  { id: "education", label: "Education", href: "#education", index: "05" },
  { id: "contact", label: "Contact", href: "#contact", index: "06" },
];

export const ABOUT_CONTENT = {
  eyebrow: "01 — PROFESSIONAL INTRODUCTION",
  headlineTop: "SCIENCE MEETS",
  headlineAccent: "STRATEGY.",
  paragraphs: [
    "Devesh Kumar Badhotiya is a Bachelor of Pharmacy (B.Pharm) graduate from Mathura currently pursuing the first year of his Master of Business Administration (MBA) with Marketing as his core specialization.",
    "Bridging a foundation in pharmaceutical sciences with business strategy, he is developing capabilities across brand management, consumer behaviour, market research, healthcare marketing, and business development.",
    "His prior industrial training at Astra Lifecare (India) Pvt. Ltd. and hospital training at Maheshwari Hospital provided direct exposure to GMP pharmaceutical manufacturing, quality assurance, hospital workflows, and patient-care dynamics—creating practical context for pharmaceutical product management and go-to-market thinking.",
  ],
  imageSrc: "/images/about-pharma-strategy.jpg",
  imageAlt:
    "Editorial architectural composition pairing a frosted glass apothecary prism with stepped brushed-titanium strategy blocks and a cobalt optical rod on travertine",
  imageCaption: "Pharmaceutical Science × Marketing Strategy",
  targetCareerInterests: [
    "Pharmaceutical Marketing Executive",
    "Product Management Trainee",
    "Brand Management Trainee",
    "Healthcare Marketing Executive",
    "Marketing Executive",
    "Business Development Executive",
    "Market Research Analyst",
    "Sales and Marketing Executive",
    "Digital Marketing Executive",
    "Healthcare Business Development",
  ],
  personalInterests: [
    "Reading scripts and books",
    "Watching movies",
    "Cooking",
    "Sports and games",
  ],
} as const;

export const EXPERIENCES: readonly ExperienceItem[] = [
  {
    id: "astra-lifecare",
    index: "01",
    company: "ASTRA LIFECARE (INDIA) PVT. LTD.",
    shortLabel: "Pharmaceutical Manufacturing & GMP Quality Assurance",
    role: "Industrial Trainee",
    location: "Ahmedabad, Gujarat",
    period: "February 2024 – March 2024",
    summary:
      "Completed hands-on industrial training inside pharmaceutical production and quality assurance workflows, connecting regulatory discipline with manufacturing execution.",
    responsibilities: [
      "Gained practical exposure to pharmaceutical manufacturing processes and production workflows.",
      "Developed an understanding of manufacturing principles and operational procedures.",
      "Performed analytical tests to support product quality evaluation.",
      "Learned about Good Manufacturing Practices (GMP) and quality compliance.",
      "Contributed to procedural documentation and accurate record-keeping.",
      "Developed an understanding of pharmaceutical quality assurance and regulatory requirements.",
    ],
    visualDisclaimer:
      "Portfolio Presentation Concept — Editorial photography study representing GMP manufacturing & QA training; not verified internal facility imagery.",
    imageSrc: "/images/astra-lifecare-concept.jpg",
    imageAlt:
      "Editorial studio still life of borosilicate pharmaceutical vials, precision stainless steel caliper, and archival specification cards",
    theme: "light",
    tags: [
      "GMP Standards",
      "Quality Assurance",
      "Analytical Testing",
      "Production Workflows",
      "Regulatory Documentation",
    ],
    focusPhases: [
      {
        tabId: "manufacturing",
        tabLabel: "Manufacturing & GMP",
        kicker: "01A · PLANT OPERATIONS",
        headline: "Production Workflows & GMP Compliance",
        steps: [
          { label: "Exposure", value: "Work regimes & manufacturing SOPs" },
          { label: "Standard", value: "Good Manufacturing Practices (GMP)" },
          { label: "Record", value: "Procedural documentation accuracy" },
        ],
      },
      {
        tabId: "quality",
        tabLabel: "QA & Analytical Testing",
        kicker: "01B · QUALITY ASSURANCE",
        headline: "Analytical Evaluation & Regulatory Rigor",
        steps: [
          { label: "Testing", value: "Analytical tests for product quality" },
          { label: "Compliance", value: "Regulatory requirement awareness" },
          { label: "Insight", value: "Quality foundation for pharma branding" },
        ],
      },
    ],
  },
  {
    id: "maheshwari-hospital",
    index: "02",
    company: "MAHESHWARI HOSPITAL",
    shortLabel: "Emergency, CCU & Healthcare Service Delivery",
    role: "Hospital Trainee",
    location: "Mathura, Uttar Pradesh",
    period: "June 2024 – August 2024",
    summary:
      "Observed clinical workflows and healthcare delivery first-hand inside the Emergency and Cardiac Care Unit (CCU), building direct empathy for patient and prescriber needs.",
    responsibilities: [
      "Gained practical exposure to hospital operations and healthcare environments.",
      "Worked in the Emergency and Cardiac Care Unit (CCU).",
      "Observed patient-doctor interactions and healthcare service delivery.",
      "Gained basic practical experience in first aid and wound dressing.",
      "Observed and assisted with patient drug-delivery processes under appropriate supervision.",
      "Developed an understanding of patient care, hospital workflows and healthcare operations.",
    ],
    visualDisclaimer:
      "Portfolio Presentation Concept — Editorial clinical operations dossier representing Emergency & CCU training exposure; no patient or institutional metrics disclosed.",
    imageSrc: "/images/maheshwari-hospital-concept.jpg",
    imageAlt:
      "Editorial dark-slate clinical clipboard and archival healthcare workflow notebook with cobalt ribbon bookmark",
    theme: "dark",
    tags: [
      "Emergency & CCU",
      "Patient Care Workflows",
      "Supervised Drug Delivery",
      "First Aid & Dressing",
      "Healthcare Operations",
    ],
    focusPhases: [
      {
        tabId: "clinical",
        tabLabel: "Emergency & CCU",
        kicker: "02A · CLINICAL EXPOSURE",
        headline: "Emergency & Cardiac Care Unit Immersion",
        steps: [
          { label: "Setting", value: "Emergency & Cardiac Care Unit (CCU)" },
          { label: "Practice", value: "Basic first aid & wound dressing" },
          { label: "Delivery", value: "Supervised patient drug-delivery" },
        ],
      },
      {
        tabId: "insights",
        tabLabel: "Healthcare Dynamics",
        kicker: "02B · STAKEHOLDER INSIGHT",
        headline: "Patient-Doctor & Hospital Workflow Context",
        steps: [
          { label: "Dynamics", value: "Patient-doctor service interactions" },
          { label: "Operations", value: "Hospital care coordination workflows" },
          { label: "Marketing Link", value: "Empathy for healthcare buyers & clinicians" },
        ],
      },
    ],
  },
];

export const SKILL_GROUPS: readonly SkillGroupItem[] = [
  {
    id: "core-marketing",
    index: "01",
    title: "CORE MARKETING SPECIALIZATION",
    badge: "MBA ACADEMIC FOCUS",
    statement:
      "Areas of academic study and structured professional development within the first-year MBA Marketing curriculum.",
    skills: [
      { name: "Marketing Management" },
      { name: "Pharmaceutical Marketing" },
      { name: "Brand Management" },
      { name: "Consumer Behaviour" },
      { name: "Market Research" },
      { name: "Digital Marketing" },
      { name: "Product Management" },
      { name: "Marketing Strategy" },
      { name: "Market Segmentation & Targeting" },
      { name: "Sales & Business Development" },
      { name: "Customer Relationship Management" },
      { name: "Competitor Analysis" },
      { name: "Product Positioning" },
      { name: "Marketing Mix (4Ps)" },
      { name: "Healthcare Marketing" },
      { name: "Go-to-Market Strategy" },
    ],
    blueprint: {
      inputs: ["Pharmaceutical Science Context", "MBA Marketing Frameworks", "Hospital & GMP Exposure"],
      methodology: [
        "STP Segmentation, Targeting & Positioning",
        "4Ps Marketing Mix & Brand Architecture",
        "Healthcare Go-to-Market Strategy Study",
      ],
      output: "Structured marketing foundation connecting clinical product credibility with customer value.",
    },
  },
  {
    id: "research-analysis",
    index: "02",
    title: "RESEARCH & ANALYTICAL SKILLS",
    badge: "DEVELOPING CAPABILITY",
    statement:
      "Quantitative and qualitative market inquiry skills developed through academic frameworks and survey-based projects.",
    skills: [
      { name: "Market Research" },
      { name: "Consumer Survey Design" },
      { name: "Competitor Analysis" },
      { name: "Customer Segmentation" },
      { name: "Data Interpretation" },
      { name: "Marketing Performance Analysis" },
    ],
    blueprint: {
      inputs: ["Structured Questionnaires", "Competitor Product Benchmarks", "Sample Market Data"],
      methodology: [
        "Primary Survey Design via Google Forms",
        "Excel Data Cleaning & Trend Interpretation",
        "Segment Profiling & Synthesis Charts",
      ],
      output: "Clear, evidence-led consumer and market insights formatted for management decisions.",
    },
  },
  {
    id: "digital-marketing",
    index: "03",
    title: "DIGITAL MARKETING & CHANNELS",
    badge: "ACADEMIC & PLANNED STUDY",
    statement:
      "Core digital growth concepts being built alongside planned Google and HubSpot marketing certifications.",
    skills: [
      { name: "Social Media Marketing" },
      { name: "Content Marketing" },
      { name: "Search Engine Optimization (SEO)" },
      { name: "Digital Campaign Planning" },
      { name: "Customer Engagement" },
    ],
    blueprint: {
      inputs: ["Target Audience Personas", "Content Calendar Themes", "Campaign Funnel Stages"],
      methodology: [
        "Audience-Aligned Content & SEO Mapping",
        "Channel-Specific Promotional Assets",
        "Reach, Engagement & Conversion KPI Framing",
      ],
      output: "Coordinated digital awareness and engagement plans tailored to healthcare audiences.",
    },
  },
  {
    id: "software-tools",
    index: "04",
    title: "SOFTWARE & TOOLS",
    badge: "CURRENT & LEARNING ROADMAP",
    statement:
      "Productivity, survey, and visual design tools paired with structured analytics tools slated for MBA development.",
    skills: [
      { name: "Microsoft Excel", note: "Data organization & charts" },
      { name: "Microsoft PowerPoint", note: "Executive & strategy decks" },
      { name: "Google Forms", note: "Consumer survey design" },
      { name: "Canva", note: "Promotional & brand visuals" },
      { name: "Power BI", note: "Planned skill development" },
      { name: "Google Analytics", note: "Planned post-course learning" },
    ],
    blueprint: {
      inputs: ["Survey Responses", "Sample Sales Tables", "Brand Messaging Assets"],
      methodology: [
        "Spreadsheet Structuring in Microsoft Excel",
        "Visual Mockups & Collaterals in Canva",
        "Strategy Presentation Storytelling in PowerPoint",
      ],
      output: "Polished slide decks, survey summaries, and campaign concepts ready for internship teams.",
    },
  },
  {
    id: "transferable-skills",
    index: "05",
    title: "PROFESSIONAL & TRANSFERABLE SKILLS",
    badge: "PROVEN IN TRAINING & ACADEMICS",
    statement:
      "Work habits forged through strict GMP documentation, high-pressure CCU hospital shifts, and collaborative coursework.",
    skills: [
      { name: "Critical Thinking" },
      { name: "Problem-Solving" },
      { name: "Analytical Thinking" },
      { name: "Communication" },
      { name: "Teamwork" },
      { name: "Leadership" },
      { name: "Time Management" },
      { name: "Organization" },
      { name: "Attention to Detail" },
      { name: "Observation Skills" },
      { name: "Adaptability" },
      { name: "Presentation Skills" },
    ],
    blueprint: {
      inputs: ["High-Accuracy GMP SOPs", "Emergency & CCU Coordination", "Academic Presentations"],
      methodology: [
        "Disciplined Record-Keeping & Observation",
        "Cross-Functional Team Collaboration",
        "Structured Verbal & Slide Communication",
      ],
      output: "Reliable early-career execution across fast-moving marketing and commercial teams.",
    },
  },
];

export const MBA_PROJECTS: readonly MbaProjectItem[] = [
  {
    id: "pharma-product-strategy",
    index: "01",
    title: "Pharmaceutical Product Marketing Strategy",
    status: "PROPOSED MBA ACADEMIC PROJECT",
    overview:
      "Develop a comprehensive marketing and launch strategy for introducing a hypothetical pharmaceutical product into a competitive therapeutic category.",
    objective:
      "Formulate an actionable Segmentation, Targeting, Positioning (STP) and 4Ps marketing plan with a structured go-to-market roadmap.",
    problemStatement:
      "New pharmaceutical brands face intense generic competition and strict prescriber skepticism; clear differentiation and compliant launch sequencing are critical for early adoption.",
    methodology: [
      "Secondary category & competitor landscape benchmarking",
      "Prescriber and patient segment profiling (STP framework)",
      "Marketing Mix (Product, Price, Place, Promotion) architecture",
      "Phased Go-to-Market (GTM) rollout planning",
    ],
    toolsUsed: ["Microsoft Excel", "Microsoft PowerPoint", "Canva"],
    keyActivities: [
      "Identify target customer profiles and clinical market segments",
      "Conduct competitor positioning and pricing tier analysis",
      "Craft product positioning statements and compliant promotional themes",
      "Build a phased GTM execution timeline",
    ],
    expectedOutcomes: [
      "Practical mastery of STP and 4Ps in a regulated pharmaceutical market",
      "Ability to translate clinical formulation benefits into clear commercial messaging",
    ],
    deliverables: [
      "Executive GTM Strategy Deck (PowerPoint)",
      "Competitor Benchmarking & Positioning Matrix (Excel)",
    ],
  },
  {
    id: "consumer-behaviour-healthcare",
    index: "02",
    title: "Consumer Behaviour Analysis in Healthcare",
    status: "PROPOSED MBA ACADEMIC PROJECT",
    overview:
      "Study consumer preferences, trust drivers, and purchasing behaviour across over-the-counter and healthcare wellness categories.",
    objective:
      "Identify distinct customer segments and quantify the primary factors shaping healthcare brand preference and repeat purchase intent.",
    problemStatement:
      "Healthcare buyers balance medical credibility, affordability, pharmacist recommendations, and digital reviews differently across demographics.",
    methodology: [
      "Structured primary questionnaire design",
      "Cross-tabulation and segmentation of respondent responses",
      "Factor ranking across price, recommendation, packaging, and trust",
    ],
    toolsUsed: ["Google Forms", "Microsoft Excel", "Microsoft PowerPoint"],
    keyActivities: [
      "Design and pilot a structured consumer survey instrument",
      "Collect and clean sample respondent data",
      "Analyze buying triggers and brand loyalty patterns",
      "Visualize segment findings through charts and summary tables",
    ],
    expectedOutcomes: [
      "Hands-on proficiency in survey design and quantitative consumer interpretation",
      "Evidence-based segmentation insights applicable to healthcare brand teams",
    ],
    deliverables: [
      "Survey Questionnaire & Dataset Summary (Google Forms / Excel)",
      "Consumer Insights Findings Report & Chart Deck",
    ],
  },
  {
    id: "healthcare-brand-positioning",
    index: "03",
    title: "Healthcare Brand Management and Positioning",
    status: "PROPOSED MBA ACADEMIC PROJECT",
    overview:
      "Design a complete brand identity, differentiation territory, and positioning strategy for a hypothetical healthcare brand.",
    objective:
      "Establish a memorable, trust-anchored brand narrative and visual identity system capable of standing out in crowded pharmacy and digital shelves.",
    problemStatement:
      "Many healthcare products communicate purely functional specifications, leaving whitespace for clear, human-centered brand positioning and recall.",
    methodology: [
      "Competitor brand audit across messaging, tone, and visual cues",
      "Whitespace mapping and value-proposition framing",
      "Brand identity, tagline, and awareness campaign blueprint",
    ],
    toolsUsed: ["Canva", "Microsoft PowerPoint", "Microsoft Excel"],
    keyActivities: [
      "Audit competitor healthcare brands and communication styles",
      "Pinpoint brand differentiation opportunities",
      "Develop conceptual brand identity, messaging pillars, and tagline",
      "Outline an integrated promotional and brand awareness rollout",
    ],
    expectedOutcomes: [
      "Applied understanding of brand equity, perceptual mapping, and messaging hierarchy",
      "Portfolio-ready brand concept artifact connecting visual identity with strategy",
    ],
    deliverables: [
      "Brand Positioning & Perceptual Map Deck",
      "Conceptual Brand Identity & Promotional Moodboard (Canva)",
    ],
  },
  {
    id: "digital-campaign-healthcare",
    index: "04",
    title: "Digital Marketing Campaign for a Healthcare Brand",
    status: "PROPOSED MBA ACADEMIC PROJECT",
    overview:
      "Plan a multi-channel digital marketing campaign for a hypothetical healthcare company covering content planning, audience targeting, and KPI definition.",
    objective:
      "Structure an end-to-end digital funnel connecting educational healthcare content with measurable reach, engagement, and conversion benchmarks.",
    problemStatement:
      "Healthcare brands must educate audiences responsibly while maintaining high organic visibility and measurable digital campaign ROI.",
    methodology: [
      "Audience persona definition and search-intent topic mapping",
      "Editorial social media calendar scheduling across 4 weeks",
      "Funnel KPI architecture (Reach, Engagement, CTR, Conversion)",
    ],
    toolsUsed: ["Canva", "Microsoft Excel", "Microsoft PowerPoint"],
    keyActivities: [
      "Define core digital audience segments and content pillars",
      "Create a structured 30-day social media and SEO content calendar",
      "Design sample educational posts and promotional creatives",
      "Establish KPI tracking formulas using sample campaign benchmarks",
    ],
    expectedOutcomes: [
      "Practical fluency in campaign planning, SEO content alignment, and funnel metrics",
      "Preparedness for digital marketing and brand executive internship roles",
    ],
    deliverables: [
      "30-Day Content Calendar & KPI Tracking Sheet (Excel)",
      "Sample Campaign Creative Assets & Deck (Canva / PowerPoint)",
    ],
  },
  {
    id: "pharma-sales-distribution",
    index: "05",
    title: "Pharmaceutical Sales and Distribution Analysis",
    status: "PROPOSED MBA ACADEMIC PROJECT",
    overview:
      "Examine pharmaceutical supply and trade channels across CFA/distributors, stockists, retail pharmacies, and hospital procurement using illustrative sample sales data.",
    objective:
      "Diagnose channel bottlenecks, stock-out patterns, and margin structures to recommend practical trade and sales-force execution improvements.",
    problemStatement:
      "Even high-potential healthcare products underperform when secondary sales visibility, stockist coverage, or institutional hospital supply chains face friction.",
    methodology: [
      "Channel mapping across Distributors → Stockists → Retailers → Hospitals",
      "Illustrative regional secondary sales and inventory turnover analysis",
      "Bottleneck diagnosis and channel incentive recommendations",
    ],
    toolsUsed: ["Microsoft Excel", "Microsoft PowerPoint"],
    keyActivities: [
      "Map stakeholder roles across retail and institutional pharma channels",
      "Analyze illustrative sample territory sales and stockist movement data",
      "Identify fulfillment delays, coverage gaps, and channel challenges",
      "Recommend actionable territory sales and distribution improvements",
    ],
    expectedOutcomes: [
      "Commercial grasp of Indian pharmaceutical trade tiers and field-sales KPIs",
      "Capability to link supply-chain realities (GMP/Hospital context) with sales strategy",
    ],
    deliverables: [
      "Illustrative Channel Performance Workbook (Excel)",
      "Trade & Sales Strategy Recommendations Deck (PowerPoint)",
    ],
  },
];

export const EDUCATION_ITEMS: readonly EducationItem[] = [
  {
    id: "mba-marketing",
    index: "01",
    institution: "LOVELY PROFESSIONAL UNIVERSITY",
    degree: "Master of Business Administration (MBA)",
    specialization: "Specialization: Marketing",
    boardOrUniversity: "First Year, Currently Pursuing",
    period: "2026 onwards",
    status: "FIRST YEAR · PURSUING",
  },
  {
    id: "bpharm-aktu",
    index: "02",
    institution: "RAJIV ACADEMY FOR PHARMACY",
    degree: "Bachelor of Pharmacy (B.Pharm)",
    boardOrUniversity: "Dr. A.P.J. Abdul Kalam Technical University (AKTU)",
    period: "2021 – 2025",
    status: "GRADUATE DEGREE",
  },
  {
    id: "intermediate-cbse",
    index: "03",
    institution: "RAMANLAL SHORAWALA PUBLIC SCHOOL, MATHURA",
    degree: "Intermediate (Class XII)",
    boardOrUniversity: "Board: CBSE",
    period: "2020",
    highlight: "Percentage: 67%",
    status: "COMPLETED",
  },
  {
    id: "highschool-icse",
    index: "04",
    institution: "ST. FRANCIS SCHOOL, MATHURA",
    degree: "High School (Class X)",
    boardOrUniversity: "Board: ICSE",
    period: "2018",
    highlight: "Percentage: 78%",
    status: "COMPLETED",
  },
];

export const PLANNED_CERTIFICATIONS: readonly PlannedCertificationItem[] = [
  {
    id: "google-dm-ecom",
    index: "01",
    title: "Google Digital Marketing & E-commerce Professional Certificate",
    provider: "Google, through Coursera",
    focus:
      "Digital marketing fundamentals, search marketing, social media, e-commerce, customer engagement and analytics.",
    status: "Recommended / Planned",
    completionNote: "Target learning milestone — status and completion date will be updated upon earning the certificate.",
  },
  {
    id: "hubspot-dm",
    index: "02",
    title: "Digital Marketing Certification",
    provider: "HubSpot Academy",
    focus:
      "Digital marketing strategy, content marketing, SEO, social media, email marketing and digital campaign planning.",
    status: "Recommended / Planned",
    completionNote: "Target learning milestone — planned alongside MBA Marketing coursework; not yet completed.",
  },
];

export const MARQUEE_ROW_ONE = [
  "PHARMACEUTICAL MARKETING",
  "BRAND MANAGEMENT",
  "CONSUMER INSIGHTS",
  "GO-TO-MARKET STRATEGY",
  "HEALTHCARE MARKETING",
] as const;

export const MARQUEE_ROW_TWO = [
  "MBA MARKETING · B.PHARM",
  "PRODUCT POSITIONING",
  "MARKET RESEARCH",
  "STP & 4PS FRAMEWORK",
  "BUSINESS DEVELOPMENT",
] as const;

/**
 * ILLUSTRATIVE SAMPLE DATASETS ONLY (HYPOTHETICAL ACADEMIC MODELS)
 * Clearly disclosed in UI as sample data for proposed MBA Marketing projects.
 * Never represented as real company metrics, employer results, or completed client outcomes.
 */
export interface SegmentMixPoint {
  segment: string;
  tier: "Primary" | "Secondary";
  plannedReachIndex: number;
  illustrativeAdoptionIndex: number;
  awarenessScore: number;
  growthDelta: number;
}

export const SAMPLE_SEGMENT_MIX: readonly SegmentMixPoint[] = [
  {
    segment: "Retail Pharmacies",
    tier: "Primary",
    plannedReachIndex: 82,
    illustrativeAdoptionIndex: 86,
    awarenessScore: 78,
    growthDelta: 4,
  },
  {
    segment: "Hospital Formularies",
    tier: "Primary",
    plannedReachIndex: 68,
    illustrativeAdoptionIndex: 74,
    awarenessScore: 72,
    growthDelta: 6,
  },
  {
    segment: "Specialty Clinics",
    tier: "Primary",
    plannedReachIndex: 64,
    illustrativeAdoptionIndex: 69,
    awarenessScore: 66,
    growthDelta: 5,
  },
  {
    segment: "Digital Health",
    tier: "Secondary",
    plannedReachIndex: 54,
    illustrativeAdoptionIndex: 62,
    awarenessScore: 71,
    growthDelta: 8,
  },
  {
    segment: "Regional Stockists",
    tier: "Secondary",
    plannedReachIndex: 76,
    illustrativeAdoptionIndex: 73,
    awarenessScore: 64,
    growthDelta: -3,
  },
  {
    segment: "Wellness Chains",
    tier: "Secondary",
    plannedReachIndex: 58,
    illustrativeAdoptionIndex: 65,
    awarenessScore: 69,
    growthDelta: 7,
  },
];

export type CampaignScenarioKey = "awareness" | "balanced" | "conversion";

export interface CampaignFunnelPoint {
  week: string;
  phase: "Launch" | "Scale";
  reachBaseline: number;
  engagementBalanced: number;
  engagementAwareness: number;
  engagementConversion: number;
  conversionIndex: number;
}

export const SAMPLE_CAMPAIGN_FUNNEL: readonly CampaignFunnelPoint[] = [
  {
    week: "W01",
    phase: "Launch",
    reachBaseline: 120,
    engagementBalanced: 28,
    engagementAwareness: 34,
    engagementConversion: 22,
    conversionIndex: 14,
  },
  {
    week: "W02",
    phase: "Launch",
    reachBaseline: 165,
    engagementBalanced: 38,
    engagementAwareness: 46,
    engagementConversion: 31,
    conversionIndex: 19,
  },
  {
    week: "W03",
    phase: "Launch",
    reachBaseline: 210,
    engagementBalanced: 49,
    engagementAwareness: 58,
    engagementConversion: 42,
    conversionIndex: 25,
  },
  {
    week: "W04",
    phase: "Launch",
    reachBaseline: 245,
    engagementBalanced: 56,
    engagementAwareness: 66,
    engagementConversion: 48,
    conversionIndex: 31,
  },
  {
    week: "W05",
    phase: "Scale",
    reachBaseline: 290,
    engagementBalanced: 67,
    engagementAwareness: 78,
    engagementConversion: 59,
    conversionIndex: 38,
  },
  {
    week: "W06",
    phase: "Scale",
    reachBaseline: 340,
    engagementBalanced: 79,
    engagementAwareness: 91,
    engagementConversion: 71,
    conversionIndex: 46,
  },
  {
    week: "W07",
    phase: "Scale",
    reachBaseline: 385,
    engagementBalanced: 88,
    engagementAwareness: 102,
    engagementConversion: 82,
    conversionIndex: 54,
  },
  {
    week: "W08",
    phase: "Scale",
    reachBaseline: 430,
    engagementBalanced: 98,
    engagementAwareness: 112,
    engagementConversion: 94,
    conversionIndex: 63,
  },
];

export interface DistributionChannelPoint {
  month: string;
  distributorUnits: number;
  hospitalUnits: number;
  retailVelocity: number;
}

export const SAMPLE_DISTRIBUTION_DATA: readonly DistributionChannelPoint[] = [
  { month: "M01", distributorUnits: 320, hospitalUnits: 140, retailVelocity: 210 },
  { month: "M02", distributorUnits: 355, hospitalUnits: 165, retailVelocity: 240 },
  { month: "M03", distributorUnits: 390, hospitalUnits: 185, retailVelocity: 272 },
  { month: "M04", distributorUnits: 415, hospitalUnits: 210, retailVelocity: 295 },
  { month: "M05", distributorUnits: 460, hospitalUnits: 238, retailVelocity: 334 },
  { month: "M06", distributorUnits: 505, hospitalUnits: 265, retailVelocity: 372 },
];
