// TypeScript definitions for the Portfolio CMS / Admin Panel

export interface ProfileData {
  name: string;
  professionalTitle: string;
  tagline: string;
  aboutDescription: string;
  shortIntro: string;
  profileImage: string;
  heroImage: string;
  resumeUrl: string;
  email: string;
  phone: string;
  location: string;
  timezone: string;
  availabilityStatus: "available" | "busy" | "contract_only";
  availabilityText: string;
  philosophyQuote: string;
  signatureText: string;
}

export interface HeroCodeLine {
  id: string;
  num: number;
  tokens: {
    text: string;
    color?: string;
  }[];
}

export interface HeroFlowStep {
  id: string;
  stepNumber: number;
  label: string;
  type: "frontend" | "backend" | "database" | "devops";
  iconName?: string;
}

export interface HeroMetric {
  id: string;
  label: string;
  val: string;
  detail: string;
}

export interface HeroCapability {
  id: string;
  num: string;
  label: string;
  tag: string;
  iconName?: string;
}

export interface HeroData {
  eyebrow: string;
  headlineLine1: string;
  headlineLine2: string;
  subTagline: string;
  primaryCtaText: string;
  primaryCtaUrl: string;
  secondaryCtaText: string;
  secondaryCtaUrl: string;
  codeLines: HeroCodeLine[];
  metrics: HeroMetric[];
  capabilities: HeroCapability[];
  flowSteps: HeroFlowStep[];
}

export interface AboutSpecialization {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface AboutStatistic {
  id: string;
  value: string;
  label: string;
  highlight?: boolean;
}

export interface AboutData {
  sectionTitle: string;
  subtitle: string;
  originHeading: string;
  storyParagraphs: string[];
  specializations: AboutSpecialization[];
  statistics: AboutStatistic[];
}

export interface SkillItem {
  id: string;
  name: string;
  categoryId: string;
  level: "Expert" | "Advanced" | "Proficient" | "Competitive" | "Daily Driver";
  yearsOfExperience?: number;
  iconKey?: string;
  customSvg?: string;
  brandColor?: string;
  showInMarquee: boolean;
  enabled: boolean;
  sortOrder: number;
}

export interface SkillCategory {
  id: string;
  title: string;
  badgeColorClass: string;
  sortOrder: number;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  slug: string;
  category: "fullstack" | "frontend" | "backend" | "ai";
  description: string;
  longDescription: string;
  thumbnail?: string;
  gallery?: string[];
  stack: string[];
  liveUrl: string;
  githubUrl: string;
  metrics: string;
  highlights: string[];
  challenges?: string;
  futureImprovements?: string;
  featured: boolean;
  year: string;
  sortOrder: number;
  published: boolean;
}

export interface ExperienceItem {
  id: string;
  company: string;
  position: string;
  employmentType: "Full-time" | "Part-time" | "Contract" | "Remote" | "Freelance";
  location: string;
  startDate: string;
  endDate?: string;
  currentlyWorking: boolean;
  description: string;
  responsibilities: string[];
  technologies: string[];
  companyLogo?: string;
  companyUrl?: string;
  sortOrder: number;
  published: boolean;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  department: string;
  period: string;
  startYear?: string;
  endYear?: string;
  currentlyStudying: boolean;
  resultGpa?: string;
  description: string;
  institutionLogo?: string;
  institutionUrl?: string;
  sortOrder: number;
  published: boolean;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  platform: string;
  recipient: string;
  date: string;
  expirationDate?: string;
  credentialId: string;
  credentialUrl: string;
  image: string;
  badge: string;
  badgeClass: string;
  description: string;
  skills: string[];
  sortOrder: number;
  published: boolean;
}

export interface CodingProfileItem {
  id: string;
  platform: string;
  handle: string;
  solved: number;
  rating: string;
  maxRating?: string;
  rank: string;
  contests: number;
  url: string;
  iconType: string;
  sortOrder: number;
  published: boolean;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar?: string;
  text: string;
  rating: number;
  profileUrl?: string;
  sortOrder: number;
  published: boolean;
}

export interface ServiceItem {
  id: string;
  num: string;
  code: string;
  title: string;
  description: string;
  features?: string[];
  iconName: string;
  cardTilt?: string;
  tapeAngle?: string;
  sortOrder: number;
  published: boolean;
}

export interface BlogPostItem {
  id: string;
  title: string;
  slug: string;
  coverImage?: string;
  excerpt: string;
  content: string;
  tags: string[];
  category: string;
  author: string;
  publishedAt: string;
  published: boolean;
  featured: boolean;
  seoTitle?: string;
  seoDescription?: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  isRead: boolean;
  isArchived: boolean;
}

export interface SocialLinkItem {
  id: string;
  label: string;
  handle: string;
  href: string;
  iconKey: string;
  enabled: boolean;
  sortOrder: number;
}

export interface NavItem {
  id: string;
  label: string;
  sectionId: string;
  sortOrder: number;
  enabled: boolean;
}

export interface HomepageSection {
  id: string;
  sectionId: string;
  name: string;
  title?: string;
  subtitle?: string;
  enabled: boolean;
  sortOrder: number;
}

export interface SeoSettings {
  siteTitle: string;
  metaDescription: string;
  keywords: string[];
  author: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  twitterCard: string;
  canonicalUrl: string;
  faviconUrl: string;
}

export interface MediaItem {
  id: string;
  filename: string;
  originalName: string;
  url: string;
  mimeType: string;
  size: number;
  uploadedAt: string;
}

export interface AdminUser {
  id: string;
  username: string;
  passwordHash: string;
  name: string;
  role: "admin" | "editor";
  createdAt: string;
  updatedAt?: string;
}

export interface CMSDatabase {
  profile: ProfileData;
  hero: HeroData;
  about: AboutData;
  skillCategories: SkillCategory[];
  skills: SkillItem[];
  projects: ProjectItem[];
  experience: ExperienceItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  codingProfiles: CodingProfileItem[];
  testimonials: TestimonialItem[];
  services: ServiceItem[];
  blogs: BlogPostItem[];
  messages: ContactMessage[];
  socials: SocialLinkItem[];
  navigation: NavItem[];
  sections: HomepageSection[];
  seo: SeoSettings;
  media: MediaItem[];
  users: AdminUser[];
  lastUpdated: string;
}
