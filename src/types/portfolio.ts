export type HeroMode = "cosmic-3d" | "nature-parallax";

export type ProjectCategory = "web-dev" | "ui-ux" | "motion-3d";

export interface TechChip {
  name: string;
  icon: string;
  color: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: ProjectCategory;
  categoryLabel: string;
  subCategory: string;
  brandColor: string;
  brandAccentText?: string;
  thumbnailUrl: string;
  galleryUrls: string[];
  techStack: TechChip[];
  highlights: string[];
  problem: string;
  solution: string;
  impact: string;
  liveUrl?: string;
  repoUrl?: string;
  role: string;
  client: string;
  year: string;
  isFeatured: boolean;
}

export interface CredentialItem {
  id: string;
  type: "certificate" | "award";
  title: string;
  issuer: string;
  issuedDate: string;
  imageUrl: string;
  credentialUrl?: string;
  badgeLabel: string;
}

export interface ExperienceItem {
  id: string;
  type: "education" | "experience";
  organization: string;
  roleOrMajor: string;
  period: string;
  durationBadge?: string;
  employmentTag: string;
  initials: string;
  accentColor: string;
  coverImageUrl?: string;
  summary: string;
  responsibilities: string[];
}

export interface SkillBarItem {
  id: string;
  name: string;
  category: string;
  level: number;
  levelLabel: string;
  gradient: string;
}

export interface TechStackTile {
  name: string;
  role: string;
  accent: string;
  abbr: string;
}

export interface DisciplineItem {
  slug: ProjectCategory;
  eyebrow: string;
  title: string;
  description: string;
  stats: string;
  previewImage: string;
  brandGradient: string;
  subFilters: string[];
  comingSoon?: boolean;
}

export interface GalleryPhoto {
  id: string;
  caption: string;
  tag: string;
  imageUrl: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface GuestbookComment {
  id: string;
  author_name: string;
  message: string;
  avatar_url: string | null;
  is_pinned?: boolean;
  created_at: string;
}

export interface SocialLinkItem {
  id: "github" | "linkedin" | "instagram" | "tiktok";
  name: string;
  handle: string;
  url: string;
  accent: string;
}

export interface KpiStatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
}

export interface PortfolioConfig {
  heroMode: HeroMode;
  enableLightPortal: boolean;
  enableNavbarMascot: boolean;
  enableSpotlightPortrait: boolean;
  enableSpotifyWidget: boolean;
  enableLiveGuestbook: boolean;
  owner: {
    brandMark: string;
    fullName: string;
    shortName: string;
    badgeRole: string;
    statusText: string;
    typewriterRoles: string[];
    pipeRoles: string;
    heroIntro: string;
    aboutBio: string[];
    email: string;
    location: string;
    cvPdfPath: string;
    qrTargetUrl: string;
    portraitMainUrl: string;
    portraitRevealUrl: string;
    aboutPortraitMainUrl: string;
    aboutPortraitRevealUrl: string;
    spotifyPlaylistEmbedUrl: string;
    spotifyPlaylistOpenUrl: string;
  };
  socials: SocialLinkItem[];
  kpiStats: KpiStatItem[];
  education: ExperienceItem[];
  experiences: ExperienceItem[];
  toolMarquee: Array<{ name: string; color: string; abbr: string }>;
  skillBars: SkillBarItem[];
  techStackGrid: TechStackTile[];
  disciplines: DisciplineItem[];
  projects: ProjectItem[];
  credentials: CredentialItem[];
  galleryPhotos: GalleryPhoto[];
  faqs: FaqItem[];
  seedComments: GuestbookComment[];
}
