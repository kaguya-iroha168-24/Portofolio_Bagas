export type Locale = "id" | "en";

export type LocalizedText = {
  id: string;
  en: string;
};

export type ProjectCategory = "Web Apps" | "UI Systems" | "Performance";

export type ProjectTransparencyStatus =
  | "shipped"
  | "client"
  | "concept"
  | "nda";

export type MetricItem = {
  label: LocalizedText;
  value: string;
  numericValue?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  detail: LocalizedText;
};

export type BenchmarkRow = {
  metric: LocalizedText;
  before: string;
  after: string;
  beforeScore: number; // 0-100 visual bar scale
  afterScore: number;  // 0-100 visual bar scale
  delta: string;
  higherIsBetter: boolean;
};

export type VisualArtifact = {
  id: string;
  src: string;
  alt: LocalizedText;
  caption: LocalizedText;
  width: number;
  height: number;
};

export type BeforeAfterSpec = {
  title: LocalizedText;
  beforeLabel: LocalizedText;
  afterLabel: LocalizedText;
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: LocalizedText;
  afterAlt: LocalizedText;
  summary: LocalizedText;
};

export type DecisionItem = {
  title: LocalizedText;
  context: LocalizedText;
  decision: LocalizedText;
  tradeoff: LocalizedText;
};

export type CaseStudySections = {
  situation: LocalizedText[];
  constraints: LocalizedText[];
  decisions: DecisionItem[];
  resultsNarrative: LocalizedText;
  benchmarks: BenchmarkRow[];
  beforeAfter?: BeforeAfterSpec;
  artifacts: VisualArtifact[];
  takeaways: LocalizedText[];
};

export type Project = {
  slug: string;
  featured: boolean;
  category: ProjectCategory;
  status: ProjectTransparencyStatus;
  ndaProtected?: boolean;
  year: string;
  duration: LocalizedText;
  role: LocalizedText;
  team: LocalizedText;
  companyOrContext: LocalizedText;
  tools: string[];
  title: LocalizedText;
  summary: LocalizedText;
  thumbnail: string;
  thumbnailAlt: LocalizedText;
  keyMetrics: MetricItem[];
  liveUrl?: string;
  repoUrl?: string;
  /** Public case study body. For NDA projects, full body is served exclusively from server-only storage after password verification. */
  caseStudy?: CaseStudySections;
  ndaPublicTeaser?: {
    scope: LocalizedText;
    anonymizationNote: LocalizedText;
    demoHint: LocalizedText;
  };
};

export type ExperienceItem = {
  id: string;
  role: LocalizedText;
  company: string;
  location: string;
  period: LocalizedText;
  summary: LocalizedText;
  achievements: LocalizedText[];
  stack: string[];
};

export type EducationItem = {
  institution: string;
  degree: LocalizedText;
  period: string;
  highlights: LocalizedText;
};

export type SkillCategory = {
  id: "hard" | "soft" | "stack";
  title: LocalizedText;
  description: LocalizedText;
  items: {
    name: LocalizedText;
    levelTag?: LocalizedText;
  }[];
};

export type Testimonial = {
  id: string;
  quote: LocalizedText;
  name: string;
  role: LocalizedText;
  company: string;
  relationship: LocalizedText;
  linkedinUrl: string;
  initials: string;
};

export type CandidateProfile = {
  fullName: string;
  shortName: string;
  initials: string;
  domain: string;
  location: LocalizedText;
  timezone: string;
  availabilityBadge: LocalizedText;
  availabilityDetail: LocalizedText;
  headline: LocalizedText;
  credibilityLine: LocalizedText;
  heroQuickMetrics: {
    value: string;
    numericValue?: number;
    prefix?: string;
    suffix?: string;
    decimals?: number;
    label: LocalizedText;
  }[];
  aboutNarrative: LocalizedText;
  careerVision: LocalizedText;
  email: string;
  phoneDisplay: string;
  whatsappUrl: string;
  linkedinUrl: string;
  githubUrl: string;
  cvFileName: string;
  portfolioPdfFileName: string;
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: SkillCategory[];
};
