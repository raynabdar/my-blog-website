export type PatternType = "nodes" | "wave" | "grid" | "matrix" | "orbit" | "bars";

export interface Project {
  id: string;
  title: string;
  badge?: string;
  tags: string[];
  shortDesc: string;
  longDesc: string;
  pattern: PatternType;
  liveUrl?: string;
  repoUrl?: string;
}

export interface Track {
  id: string;
  title: string;
  artist: string;
  src: string;
  filename: string;
}

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface ContributionResult {
  total: number;
  weeks: ContributionDay[][];
  months: string[];
}

export interface Startup {
  name: string;
  role: string;
  status?: "active" | "building" | "acquired";
  period?: string;
  summary?: string;
  metric?: string;
  url?: string;
  kind?: "studio" | "company";
  logo?: string;
}

export interface Experience {
  company: string;
  role: string;
  started: string;
  duration: string;
  period: string;
  location: string;
  logo: string;
  summary: string;
  stack: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  year: string;
  credential?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  coverImage?: string;
  readingTime: string;
  status: "published" | "draft";
  recommendations: number;
  publishedAt: string;
  updatedAt: string;
}

export interface NewsletterSubscriber {
  email: string;
  subscribedAt: string;
}

export interface CallBooking {
  id: string;
  name: string;
  email: string;
  topic: string;
  date: string;
  timeSlot: string;
  notes: string;
  createdAt: string;
}
