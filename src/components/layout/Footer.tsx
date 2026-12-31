import { PROFILE, SITE_URL } from "@/data/portfolio";
import { AsciiEditorialShowcase } from "@/components/ui/ascii-footer";

export function Footer() {
  return (
    <AsciiEditorialShowcase
      brandName="RAYN"
      siteLinks={[
        { label: "Home", href: "/" },
        { label: "Projects", href: "/projects" },
        { label: "Startups", href: "/startups" },
        { label: "Experience", href: "/experience" },
        { label: "Blogs", href: "/blogs" },
        { label: "Records", href: "/records" },
      ]}
      connectLinks={[
        { label: "Email", href: `mailto:${PROFILE.email}` },
        { label: "GitHub", href: PROFILE.socials.github, external: true },
        { label: "LinkedIn", href: PROFILE.socials.linkedin, external: true },
        { label: "X", href: PROFILE.socials.x, external: true },
      ]}
      officialSiteUrl={SITE_URL}
      bookingEmail={PROFILE.email}
    />
  );
}
