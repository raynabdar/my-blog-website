import { cookies } from "next/headers";
import { ContributionGraph } from "@/components/sections/ContributionGraph";
import { ExperienceFolder } from "@/components/sections/ExperienceFolder";
import { JournalSection } from "@/components/sections/JournalSection";
import { WorkSection } from "@/components/sections/WorkSection";
import { NewsletterSection } from "@/components/sections/NewsletterSection";
import { HeroNameBadge } from "@/components/ui/HeroNameBadge";
import { MusicPlayer } from "@/components/ui/MusicPlayer";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { PROFILE } from "@/data/portfolio";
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

      </section>

      <WorkSection projects={projects} />
      <MotionReveal delay={0.14}>
        <ContributionGraph data={contributions} />
      </MotionReveal>
      <JournalSection initialPosts={blogPosts} />
      <MusicPlayer tracks={tracks} />
      <NewsletterSection />

    </div>
  );
}
