import { PROFILE, SITE_URL } from "@/data/portfolio";
import { AsciiEditorialShowcase } from "@/components/ui/ascii-footer";
import HalftoneWordmarkFooter from "@/components/layout/HalftoneWordmarkFooter";

export function Footer() {
  return (
    <footer aria-label="RAYN site footer" className="relative w-full">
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
      <HalftoneWordmarkFooter
        wordmark="RAYN"
        embedded
        backToTop={false}
        preset="night"
        palette={{ background: "rgba(11, 11, 12, 0.72)", ink: "#ffffff", warm: "#a78bfa" }}
        dotGap={5}
        radius={76}
        crop={0.03}
        grain={0.36}
        height="clamp(220px, 34vw, 320px)"
      />
    </footer>
  );
}
