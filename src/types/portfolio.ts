export type SocialPlatform = 'github' | 'linkedin' | 'email';

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  href: string;
  handle: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface HeroData {
  name: string;
  fullName: string;
  badgeText: string;
  oneLineIntro: string;
  animatedRoles: string[];
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
  statusCard: {
    eyebrow: string;
    title: string;
    location: string;
    focus: string;
    metrics: Array<{
      label: string;
      value: string;
    }>;
  };
}

export interface AboutData {
  eyebrow: string;
  title: string;
  summary: string;
  paragraphs: string[];
  interests: Array<{
    title: string;
    description: string;
    icon: 'sparkles' | 'trophy' | 'layers';
  }>;
  quickSnapshot: {
    label: string;
    items: Array<{
      key: string;
      value: string;
    }>;
  };
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  span?: 'wide' | 'normal';
  items: Array<{
    name: string;
    isPlaceholder?: boolean;
  }>;
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  category: string;
  featured?: boolean;
  description: string;
  highlights: string[];
  techStack: string[];
  liveUrl: string;
  codeUrl: string;
  statusNote?: string;
}

export interface TimelineEntry {
  id: string;
  track: 'experience' | 'education';
  title: string;
  organization: string;
  period: string;
  location?: string;
  highlightBadge?: string;
  summary: string;
  details: string[];
  isPlaceholder?: boolean;
}

export interface CertificationItem {
  id: string;
  kind: 'Hackathon' | 'Award' | 'Certification' | 'Benchmark';
  title: string;
  issuer: string;
  date: string;
  description: string;
  isPlaceholder?: boolean;
}

export interface ContactData {
  eyebrow: string;
  title: string;
  subtitle: string;
  email: string;
  location: string;
  availability: string;
  /**
   * Optional Formspree or Web3Forms endpoint URL (e.g. "https://formspree.io/f/your-id").
   * When left empty, submitting the form opens a pre-filled mailto draft as a reliable fallback.
   */
  formEndpoint: string;
}

export interface PortfolioData {
  brand: {
    monogram: string;
    wordmark: string;
    copyrightOwner: string;
  };
  navigation: NavItem[];
  socials: SocialLink[];
  hero: HeroData;
  about: AboutData;
  skills: {
    eyebrow: string;
    title: string;
    subtitle: string;
    groups: SkillGroup[];
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: ProjectItem[];
  };
  timeline: {
    eyebrow: string;
    title: string;
    subtitle: string;
    entries: TimelineEntry[];
  };
  certifications: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: CertificationItem[];
  };
  contact: ContactData;
}
