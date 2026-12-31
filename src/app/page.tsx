import { cookies } from "next/headers";
import { ContributionGraph } from "@/components/sections/ContributionGraph";
import { ExperienceFolder } from "@/components/sections/ExperienceFolder";
import { JournalSection } from "@/components/sections/JournalSection";
import { WorkSection } from "@/components/sections/WorkSection";
import { NewsletterSection } from "@/components/sections/NewsletterSection";
import { CollapsibleBio } from "@/components/ui/CollapsibleBio";
import { HeroNameBadge } from "@/components/ui/HeroNameBadge";
import { MusicPlayer } from "@/components/ui/MusicPlayer";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { PROFILE } from "@/data/portfolio";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { getAllBlogs, getAudioTracks, getExperiences, getProjects } from "@/lib/content";
import { getGithubContributions } from "@/lib/github";

export const dynamic = "force-dynamic";

export const metadata: Metadata = pageMetadata({
  title: PROFILE.name,
  description: PROFILE.bio,
  path: "/",
});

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
            aliases={PROFILE.aliases}
            avatarSrc="/images/me.jpeg"
            initialUnlocked={avatarUnlocked}
          />

          <CollapsibleBio text={PROFILE.bio} />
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
