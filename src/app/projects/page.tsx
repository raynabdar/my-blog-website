import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProjectsGrid } from "@/components/sections/ProjectsGrid";
import { getProjects } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = pageMetadata({
  title: "Projects",
  description: "Selected projects by Rayn Abdar, including Keybird, Splice, Blayer, Blurp, Bubble, and XO Blocker.",
  path: "/projects",
});

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <>
      <PageHeader
        title="Products built for real momentum."
        description="A focused collection of products and experiments."
      />
      <ProjectsGrid projects={projects} />
    </>
  );
}
