import type { Certification, Startup } from "@/types/portfolio";
import type { BookshelfBook } from "@/components/ui/Bookshelf";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || "https://raynabdar.dev";

export const PROFILE = {
  handle: "raynabdar",
  name: "Rayn Abdar",
  role: "Software Developer & AI Product Engineer",
  location: "Remote · Worldwide",
  email: "hello@raynabdar.dev",
  socials: {
    github: "https://github.com/raynabdar",
    x: "https://x.com/raynabdar",
    linkedin: "https://linkedin.com/in/raynabdar",
  },
  motto: "ship small things daily; clarity follows momentum.",
};

export const STARTUPS: Startup[] = [
  {
    name: "Pulseflow",
    role: "Founder / Engineer",
    status: "active",
    period: "2025 - now",
    summary: "An AI triage layer that converts noisy customer conversations into precise engineering tickets.",
    metric: "42% less repeat inference",
  },
  {
    name: "Briefly",
    role: "Co-founder",
    status: "building",
    period: "2024 - 2025",
    summary: "A fast document workspace for extracting contract clauses and commercial risks.",
    metric: "4s average document parse",
  },
  {
    name: "Tiny Metric",
    role: "Independent builder",
    status: "building",
    period: "2023 - 2024",
    summary: "A deliberately tiny revenue dashboard for independent software businesses.",
    metric: "15kb client bundle",
  },
];

export const CERTIFICATIONS: Certification[] = [
  { title: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", year: "2025", credential: "AWS-CP-2025" },
  { title: "Foundations of Project Management", issuer: "Google", year: "2024", credential: "GOOG-PM-2024" },
  { title: "TypeScript Professional", issuer: "Microsoft Learn", year: "2024", credential: "TS-PRO-2024" },
];

export const BOOKS: BookshelfBook[] = [
  {
    id: "ddia",
    title: "Designing Data-Intensive Applications",
    author: "Martin Kleppmann",
    color: "#1f2428",
    thickness: 46,
  },
  {
    id: "pragmatic",
    title: "The Pragmatic Programmer",
    author: "Hunt & Thomas",
    color: "#2b211f",
    thickness: 38,
  },
  {
    id: "zero-to-one",
    title: "Zero to One",
    author: "Peter Thiel",
    color: "#171c22",
    thickness: 30,
  },
  {
    id: "elements-of-style",
    title: "The Elements of Style",
    author: "Strunk & White",
    color: "#2a2824",
    thickness: 26,
  },
  {
    id: "godel-escher-bach",
    title: "Gödel, Escher, Bach",
    author: "Douglas Hofstadter",
    color: "#1c2220",
    thickness: 50,
  },
  {
    id: "refactoring-ui",
    title: "Refactoring UI",
    author: "Wathan & Schoger",
    color: "#242429",
    thickness: 32,
  },
  {
    id: "deep-work",
    title: "Deep Work",
    author: "Cal Newport",
    color: "#221d26",
    thickness: 34,
  },
];
