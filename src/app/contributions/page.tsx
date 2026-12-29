import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { ContributionGraph } from "@/components/sections/ContributionGraph";
import { PROFILE } from "@/data/portfolio";
import { getGithubContributions } from "@/lib/github";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contributions",
  description: "Recent public GitHub contribution graph and engineering activity by Rayn Abdar.",
  path: "/contributions",
});

export default async function ContributionsPage() {
  const contributions = await getGithubContributions(PROFILE.handle);
  return (
    <>
      <PageHeader title="A daily record of making." description="Recent public contribution activity, experiments, fixes, and open-source work." />
      <MotionReveal><ContributionGraph data={contributions} /></MotionReveal>
      <div className="mt-5 grid grid-cols-3 gap-3">
        {[["COMMITS", "daily"], ["PULL REQUESTS", "open"], ["ISSUES", "resolved"]].map(([label, value]) => (
          <div key={label} className="border-t border-[#262626] pt-3"><p className="font-mono text-[10.5px] text-[#737373]">{label}</p><p className="mt-1 text-[13.5px] text-[#c4c4c4]">{value}</p></div>
        ))}
      </div>
    </>
  );
}
