import Link from "next/link";
import { cookies } from "next/headers";
import { ContributionGraph } from "@/components/sections/ContributionGraph";
import { ExperienceFolder } from "@/components/sections/ExperienceFolder";
import { JournalSection } from "@/components/sections/JournalSection";
import { BookshelfSection } from "@/components/sections/BookshelfSection";
import { WorkSection } from "@/components/sections/WorkSection";
import { NewsletterSection } from "@/components/sections/NewsletterSection";
import { HeroNameBadge } from "@/components/ui/HeroNameBadge";
import { HomeBookCallButton } from "@/components/ui/HomeBookCallButton";
import { MusicPlayer } from "@/components/ui/MusicPlayer";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { PROFILE, STARTUPS } from "@/data/portfolio";
import { getAllBlogs, getAudioTracks, getExperiences, getProjects } from "@/lib/content";
import { getGithubContributions } from "@/lib/github";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [cookieStore, contributions, blogPosts, projects, experiences, tracks] = await Promise.all([
    cookies(),
    getGithubContributions(PROFILE.handle),
    getAllBlogs(),
    getProjects(),
    getExperiences(),
    getAudioTracks(),
  ]);

  const avatarUnlocked = cookieStore.get("rayn_avatar_unlocked")?.value === "1";

  const quickLinks = [
    { label: "Projects", count: String(projects.length).padStart(2, "0"), href: "/projects" },
    { label: "Startups", count: String(STARTUPS.length).padStart(2, "0"), href: "/startups" },
    { label: "Experience", count: String(experiences.length).padStart(2, "0"), href: "/experience" },
    { label: "Book a call", count: "↗", href: "/contact" },
  ];

  return (
    <div className="overflow-x-clip">
      <section aria-label="About" className="mb-8">
        <MotionReveal>
          <HeroNameBadge
            name={PROFILE.name}
            handle={PROFILE.handle}
            avatarSrc="/images/me.jpeg"
            initialUnlocked={avatarUnlocked}
          />

          <ul className="mb-6 flex flex-col gap-1.5 text-[14px] text-[#a1a1a1] sm:text-[14.5px]">
            <li>
              software developer building{" "}
              <strong className="font-medium text-[#ededed]">ai-powered web apps &amp; saas</strong>
            </li>
            <li>turning messy workflows into fast, minimal products people actually pay for</li>
            <li>focused on full-stack TypeScript, LLM pipelines, and clean interface craft</li>
            <li>available for select product builds, freelance &amp; engineering roles</li>
          </ul>
        </MotionReveal>

        <MotionReveal delay={0.08}>
          <ExperienceFolder experiences={experiences} />
        </MotionReveal>

        <MotionReveal delay={0.14}>
          <ContributionGraph data={contributions} />
        </MotionReveal>
      </section>

      <nav
        aria-label="Quick directory"
        className="surface-card mb-10 grid grid-cols-2 overflow-hidden rounded-[14px] border border-[#262626] sm:grid-cols-4"
      >
        {quickLinks.map((item, idx) => (
          <Link
            key={item.href}
            href={item.href}
            className={`group flex min-w-0 items-center justify-between gap-2 px-3 py-2.5 text-[12px] text-[#a1a1a1] transition-colors hover:bg-[#1a1a1d]/75 hover:text-[#ededed] sm:px-3.5 sm:text-[12.5px] ${
              idx % 2 === 1 ? "border-l border-[#262626]" : ""
            } ${idx >= 2 ? "border-t border-[#262626] sm:border-t-0" : ""} ${
              idx > 0 ? "sm:border-l sm:border-[#262626]" : ""
            }`}
          >
            <span className="truncate font-medium">{item.label}</span>
            <span className="shrink-0 font-mono text-[11px] tabular-nums text-[#737373] transition-colors group-hover:text-[#ededed] sm:text-[11.5px]">
              {item.count}
            </span>
          </Link>
        ))}
      </nav>

      <WorkSection projects={projects} />
      <JournalSection initialPosts={blogPosts} />
      <BookshelfSection />
      <MusicPlayer tracks={tracks} />
      <NewsletterSection />

      <section aria-label="Book a call" className="mb-4">
        <div className="surface-card flex flex-col items-stretch gap-5 rounded-[14px] border border-[#262626] p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-[16px] font-semibold tracking-tight text-[#ededed]">
              Have a product or engineering build in mind?
            </h2>
            <p className="mt-1 text-[13.5px] text-[#a1a1a1]">
              Book a quick live session directly via Cal.com.
            </p>
          </div>
          <div className="shrink-0">
            <HomeBookCallButton />
          </div>
        </div>
      </section>
    </div>
  );
}
