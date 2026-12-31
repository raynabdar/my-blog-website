import type { Certification, Startup } from "@/types/portfolio";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || "https://raynabdar.me";

export const PROFILE = {
  handle: "raynabdar",
  name: "Rayn Abdar",
  role: "Software Developer & AI Product Engineer",
  location: "Remote · Worldwide",
  email: "hey@raynabdar.me",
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

