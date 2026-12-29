"use client";

import { useState } from "react";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { ShowMoreToggle } from "@/components/ui/ShowMoreToggle";
import type { Experience } from "@/types/portfolio";

const PREVIEW_COUNT = 3;

export function ExperienceTimeline({ experiences }: { experiences: Experience[] }) {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? experiences : experiences.slice(0, PREVIEW_COUNT);
  const canToggle = experiences.length > PREVIEW_COUNT;

  if (experiences.length === 0) {
    return (
      <div className="surface-card rounded-[14px] border border-[#262626] p-8 text-center font-mono text-[12px] text-[#737373]">
        Experience coming soon.
      </div>
    );
  }

  return (
    <div>
      <div id="experience-timeline" className="relative border-l border-[#262626] pl-5">
        {visible.map((item, idx) => (
          <MotionReveal key={`${item.company}-${item.period}`} delay={idx * 0.09}>
            <article className="surface-card relative mb-8 rounded-[14px] border border-[#262626] p-5">
              <span className="absolute -left-[27px] top-6 h-2.5 w-2.5 rounded-full border-2 border-[#0a0a0a] bg-[#ededed] ring-1 ring-[#ededed]" />
              <div className="flex items-start gap-3.5">
                {item.logo ? (
                  <img
                    src={item.logo}
                    alt={`${item.company} logo`}
                    width={44}
                    height={44}
                    className="h-11 w-11 shrink-0 rounded-[9px] border border-[#262626] bg-[#141414] object-cover"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-[9px] border border-[#262626] bg-[#141414] font-mono text-[13px] text-[#a1a1a1]"
                  >
                    {item.company.slice(0, 1)}
                  </span>
                )}
                <div className="min-w-0">
                  <p className="font-mono text-[11.5px] text-[#737373]">
                    {item.period}
                    {item.duration ? ` · ${item.duration}` : ""}
                    {item.location ? ` · ${item.location}` : ""}
                  </p>
                  <h2 className="mt-1 text-[20px] font-semibold text-[#ededed]">{item.role}</h2>
                  <p className="mt-0.5 text-[13.5px] text-[#a1a1a1]">
                    {item.company}
                    {item.started ? ` · started ${item.started}` : ""}
                  </p>
                </div>
              </div>
              {item.summary ? (
                <p className="mt-4 max-w-[560px] text-[14px] leading-relaxed text-[#a1a1a1]">{item.summary}</p>
              ) : null}
              {item.stack.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-[7px] border border-[#262626] bg-[#18181b] px-2.5 py-1 font-mono text-[10.5px] text-[#a1a1a1]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </article>
          </MotionReveal>
        ))}
      </div>
      {canToggle ? (
        <ShowMoreToggle
          expanded={expanded}
          controlsId="experience-timeline"
          onToggle={() => setExpanded((value) => !value)}
        />
      ) : null}
    </div>
  );
}
