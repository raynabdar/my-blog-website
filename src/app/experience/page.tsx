import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { getExperiences } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = pageMetadata({
  title: "Experience",
  description: "Companies and roles led by Rayn Abdar, including Miux Studio, Qorlif, Wefix.codes, CLOI, HeyTrua, and Webfrel.",
  path: "/experience",
});

export default async function ExperiencePage() {
  const experiences = await getExperiences();

  return (
    <>
      <PageHeader
        title="From interfaces to infrastructure."
        description="A history of building useful systems, collaborating with teams, and turning ambiguous ideas into working software."
      />
      <ExperienceTimeline experiences={experiences} />
    </>
  );
}
