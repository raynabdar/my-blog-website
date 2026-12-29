import HalftoneWordmarkFooter, { type FooterColumn } from "@/components/layout/HalftoneWordmarkFooter";
import { PROFILE } from "@/data/portfolio";

const COLUMNS: FooterColumn[] = [
  {
    title: "Explore",
    links: [
      { label: "Projects", href: "/projects" },
      { label: "Startups", href: "/startups" },
      { label: "Experience", href: "/experience" },
    ],
  },
  {
    title: "Library",
    links: [
      { label: "Blogs", href: "/blogs" },
      { label: "Bookshelf", href: "/bookshelf" },
      { label: "Records", href: "/records" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Newsletter", href: "/newsletter" },
      { label: "Book a call", href: "/contact" },
      { label: "GitHub", href: PROFILE.socials.github, external: true },
      { label: "X", href: PROFILE.socials.x, external: true },
      { label: "LinkedIn", href: PROFILE.socials.linkedin, external: true },
    ],
  },
];

export function Footer() {
  return (
    <HalftoneWordmarkFooter
      wordmark="RAYN"
      label={`–;–( + ${PROFILE.handle} )`}
      meta="Founder · AI products & studios"
      columns={COLUMNS}
      preset="night"
      palette={{ background: "rgba(11, 11, 12, 0.88)", ink: "#ffffff", warm: "#a78bfa" }}
      dotGap={5}
      radius={76}
      crop={0.03}
      grain={0.36}
      height="clamp(330px, 44vw, 430px)"
    />
  );
}
