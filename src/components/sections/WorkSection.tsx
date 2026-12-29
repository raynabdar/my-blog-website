"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { PatternCanvas } from "@/components/ui/PatternCanvas";
import type { Project } from "@/types/portfolio";

interface WorkSectionProps {
  projects: Project[];
}

export function WorkSection({ projects }: WorkSectionProps) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  const previewCount = 3;
  const visibleProjects = showAll ? projects : projects.slice(0, previewCount);

  const navigate = (delta: number) => {
    setActiveIdx((curr) => (curr === null || projects.length === 0 ? null : (curr + delta + projects.length) % projects.length));
  };

  useEffect(() => {
    if (activeIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIdx(null);
      if (e.key === "ArrowLeft") navigate(-1);
      if (e.key === "ArrowRight") navigate(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIdx, projects.length]);

  const activeProject = activeIdx !== null ? projects[activeIdx] : null;

  return (
    <section id="projects" aria-labelledby="projects-heading" className="mb-12">
      <div className="mb-3.5 flex items-baseline justify-between gap-3">
        <h2
          id="projects-heading"
          className="font-mono text-[13px] font-medium lowercase tracking-wide text-[#737373]"
        >
          projects
        </h2>
        <Link
          href="/projects"
          className="font-mono text-[11.5px] text-[#737373] transition-colors hover:text-[#ededed]"
        >
          view all -&gt;
        </Link>
      </div>

      <div className="surface-card overflow-hidden rounded-[14px] border border-[#262626]">
        {projects.length === 0 ? (
          <p className="px-4 py-6 font-mono text-[12px] text-[#737373]">
            Projects coming soon.
          </p>
        ) : (
          <div id="home-projects-list" className="flex flex-col divide-y divide-[#262626]/80">
            {visibleProjects.map((proj, idx) => (
              <button
                key={proj.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className="group grid w-full cursor-pointer grid-cols-[64px_1fr] items-center gap-4 px-3.5 py-3.5 text-left transition-colors hover:bg-[#1a1a1d]/75 sm:grid-cols-[76px_1fr_auto]"
              >
                <div className="h-[44px] w-[64px] shrink-0 overflow-hidden rounded-[8px] border border-[#262626] bg-[#111111] sm:h-[50px] sm:w-[76px]">
                  <PatternCanvas pattern={proj.pattern} width={152} height={100} seedOffset={idx * 0.7} />
                </div>

                <div className="min-w-0">
                  <div className="mb-0.5 flex flex-wrap items-center gap-2">
                    <span className="text-[14.5px] font-medium text-[#ededed]">{proj.title}</span>
                    {proj.badge && (
                      <span className="rounded-[6px] border border-[#262626] bg-[#161618] px-1.5 py-[1px] font-mono text-[11px] text-[#a1a1a1]">
                        {proj.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-[13.5px] leading-snug text-[#a1a1a1]">{proj.shortDesc}</p>
                </div>

                <span className="hidden pr-1 font-mono text-xs text-[#737373] transition-colors group-hover:text-[#ededed] sm:inline">
                  -&gt;
                </span>
              </button>
            ))}
          </div>
        )}
        {projects.length > previewCount ? (
          <div className="border-t border-[#262626]/80 px-3.5 py-2.5">
            <button
              type="button"
              aria-expanded={showAll}
              aria-controls="home-projects-list"
              onClick={() => setShowAll((value) => !value)}
              className="cursor-pointer font-mono text-[11.5px] text-[#a1a1a1] transition-colors hover:text-[#ededed]"
            >
              {showAll ? "Show less" : "Show more"}
            </button>
          </div>
        ) : null}
      </div>

      {activeProject && activeIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveIdx(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
        >
          <div className="modal-animate surface-card max-h-[90vh] w-full max-w-[580px] overflow-y-auto rounded-[18px] border border-[#34343c] shadow-2xl">
            <div className="relative h-[210px] w-full overflow-hidden border-b border-[#262626] bg-[#111113]">
              <PatternCanvas pattern={activeProject.pattern} width={580} height={210} animate />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111112] via-transparent to-transparent" />
              <button
                type="button"
                onClick={() => setActiveIdx(null)}
                className="absolute top-3.5 right-3.5 cursor-pointer rounded-[8px] border border-[#34343c] bg-[#0b0b0c]/85 px-2.5 py-1 font-mono text-[11.5px] text-[#c4c4c4] backdrop-blur-md transition-colors hover:border-[#ededed] hover:text-white"
              >
                [close]
              </button>
              {activeProject.badge && (
                <span className="absolute bottom-3.5 left-5 rounded-[7px] border border-[#34343c] bg-[#0b0b0c]/85 px-2 py-0.5 font-mono text-[10.5px] uppercase tracking-wider text-[#ededed] backdrop-blur-md">
                  {activeProject.badge}
                </span>
              )}
            </div>

            <div className="p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h3 id="modal-project-title" className="text-[22px] font-semibold tracking-tight text-[#ededed]">
                  {activeProject.title}
                </h3>
                <span className="font-mono text-[11.5px] tabular-nums text-[#737373]">
                  {String(activeIdx + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                </span>
              </div>

              <p className="mt-3 text-[14.5px] leading-relaxed text-[#b4b4b8]">
                {activeProject.longDesc}
              </p>

              {activeProject.tags.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {activeProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-[7px] border border-[#2a2a30] bg-[#16161a]/90 px-2 py-0.5 font-mono text-[11px] text-[#a1a1a1]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}

              {(activeProject.liveUrl || activeProject.repoUrl) && (
                <div className="mt-6 flex flex-wrap items-center gap-2.5">
                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-[10px] bg-white px-4 py-2 font-mono text-[12px] font-medium text-[#0a0a0a] transition-colors hover:bg-[#f4f1ea]"
                    >
                      Check Live ↗
                    </a>
                  )}
                  {activeProject.repoUrl && (
                    <a
                      href={activeProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-[10px] border border-[#34343c] bg-[#17171b]/90 px-4 py-2 font-mono text-[12px] text-[#ededed] transition-colors hover:border-[#ededed]"
                    >
                      Check GitHub Repo ↗
                    </a>
                  )}
                </div>
              )}

              <div className="mt-6 flex items-center justify-between border-t border-[#262626]/80 pt-4 font-mono text-[12px] text-[#a1a1a1]">
                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  className="cursor-pointer rounded-[8px] px-2.5 py-1 transition-colors hover:bg-[#1c1c20] hover:text-[#ededed]"
                >
                  &lt;- prev project
                </button>
                <button
                  type="button"
                  onClick={() => navigate(1)}
                  className="cursor-pointer rounded-[8px] px-2.5 py-1 transition-colors hover:bg-[#1c1c20] hover:text-[#ededed]"
                >
                  next project -&gt;
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
