import type { Certification, Startup } from "@/types/portfolio";
import type { BookshelfBook } from "@/components/ui/Bookshelf";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || "https://www.raynabdar.me";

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
    name: "Miux Studio",
    role: "Founder & CEO",
    period: "Present",
    summary:
      "Design & development studio/agency building AI products, automation (AaaS) and brands that help businesses scale.",
    url: "https://miux.studio",
    kind: "studio",
  },
  {
    name: "Qorlif",
    role: "Founder & CEO",
    period: "Present",
    summary: "qorlif.tech · @Qorlif. Main app builder.",
    url: "https://qorlif.tech",
  },
  {
    name: "Wefix.codes",
    role: "Founder · Software Engineer · Product Designer",
    status: "building",
    period: "Launching Jan 2027",
    summary: "Open-source AI coding agent that builds and fixes code. wefix.codes · @wefixcodes.",
    url: "https://wefix.codes",
  },
  {
    name: "CLOI",
    role: "CEO · Software Engineer",
    period: "Present",
  },
  {
    name: "HeyTrua",
    role: "Founder · CEO · Software Engineer",
    period: "Present",
  },
  {
    name: "Webfrel",
    role: "Founder & Creative Director",
    period: "Present",
    kind: "studio",
  },
];

export const CERTIFICATIONS: Certification[] = [];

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
