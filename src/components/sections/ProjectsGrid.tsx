"use client";

import { useState } from "react";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { PatternCanvas } from "@/components/ui/PatternCanvas";
import { ShowMoreToggle } from "@/components/ui/ShowMoreToggle";
import type { Project } from "@/types/portfolio";

const PREVIEW_COUNT = 4;

export function ProjectsGrid({ projects }: { projects: Project[] }) {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? projects : projects.slice(0, PREVIEW_COUNT);
  const canToggle = projects.length > PREVIEW_COUNT;

  if (projects.length === 0) {
    return (
      <div className="surface-card rounded-[14px] border border-[#262626] p-8 text-center font-mono text-[12px] text-[#737373]">
        Projects coming soon.
      </div>
    );
  }

  return (
    <div>
      <div id="projects-grid" className="grid gap-4 sm:grid-cols-2">
        {visible.map((project, idx) => (
          <MotionReveal key={project.id} delay={idx * 0.055}>
            <article id={project.id} className="surface-card overflow-hidden rounded-[14px] border border-[#262626] transition-colors hover:border-[#444444]">
              <div className="h-[180px] overflow-hidden border-b border-[#262626]">
                <PatternCanvas pattern={project.pattern} width={560} height={360} animate seedOffset={idx} />
              </div>
              <div className="p-4.5">
                <div className="mb-2 flex items-center justify-between gap-3">
                  <h2 className="text-[16px] font-semibold text-[#ededed]">{project.title}</h2>
                  {project.badge && (
                    <span className="rounded-[6px] border border-[#262626] bg-[#161618] px-1.5 py-0.5 font-mono text-[10.5px] text-[#a1a1a1]">
                      {project.badge}
                    </span>
                  )}
                </div>
                {project.shortDesc ? (
                  <p className="min-h-[60px] text-[13.5px] leading-relaxed text-[#a1a1a1]">{project.shortDesc}</p>
                ) : null}
                {(project.liveUrl || project.repoUrl) && (
                  <div className="mt-4 flex flex-wrap gap-3 border-t border-[#262626] pt-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="font-mono text-[11.5px] text-[#ededed] underline underline-offset-4"
                      >
                        Check Live ↗
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="font-mono text-[11.5px] text-[#a1a1a1] underline underline-offset-4 hover:text-[#ededed]"
                      >
                        GitHub Repo ↗
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          </MotionReveal>
        ))}
      </div>
      {canToggle ? (
        <ShowMoreToggle
          expanded={expanded}
          controlsId="projects-grid"
          onToggle={() => setExpanded((value) => !value)}
        />
      ) : null}
    </div>
  );
}
