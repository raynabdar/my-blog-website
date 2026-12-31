"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { Experience } from "@/types/portfolio";

interface ExperienceFolderProps {
  experiences: Experience[];
}

export function ExperienceFolder({ experiences }: ExperienceFolderProps) {
  const [folderOpen, setFolderOpen] = useState(true);
  const [expandedIdx, setExpandedIdx] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  const previewCount = 3;
  const previewExperiences = experiences.slice(0, previewCount);
  const extraExperiences = experiences.slice(previewCount);
  const openScrollYRef = useRef<number>(0);

  useEffect(() => {
    if (expandedIdx === null) return;
    openScrollYRef.current = window.scrollY;

    const onScroll = () => {
      if (window.scrollY - openScrollYRef.current > 60) {
        setExpandedIdx(null);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [expandedIdx]);

  return (
    <div
      role="region"
      aria-label="Experience companies folder"
      className="surface-card mb-5 overflow-hidden rounded-[14px] border border-[#262626]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#262626]/80 px-3.5 py-2.5">
        <button
          type="button"
          onClick={() => {
            setFolderOpen((prev) => !prev);
            setExpandedIdx(null);
          }}
          aria-expanded={folderOpen}
          className="flex cursor-pointer items-center gap-2 font-mono text-[12px] text-[#ededed] transition-colors hover:text-white"
        >
          <span
            className={`inline-block text-[#737373] transition-transform duration-300 ${
              folderOpen ? "rotate-90" : "rotate-0"
            }`}
            aria-hidden="true"
          >
            ▸
          </span>
          <span>experience</span>
          <span className="text-[#737373]">
            ({String(experiences.length).padStart(2, "0")})
          </span>
        </button>

        <div className="flex items-center gap-3 font-mono text-[11.5px]">
          <Link
            href="/experience"
            className="text-[#737373] transition-colors hover:text-[#ededed]"
          >
            [page]
          </Link>
          <button
            type="button"
            onClick={() => {
              setFolderOpen((prev) => !prev);
              setExpandedIdx(null);
            }}
            className="cursor-pointer text-[#a1a1a1] transition-colors hover:text-[#ededed]"
          >
            {folderOpen ? "[hide]" : "[open]"}
          </button>
        </div>
      </div>

      <div className="collapse-panel" data-open={folderOpen ? "true" : "false"}>
        <div className="collapse-inner">
          <div id="home-experience-list">
          {experiences.length === 0 ? (
            <p className="px-4 py-5 font-mono text-[12px] text-[#737373]">
              Experience coming soon.
            </p>
          ) : (
            <ul className="divide-y divide-[#262626]/80">
              {previewExperiences.map((item, idx) => {
                const isOpen = expandedIdx === idx;
                return (
                  <li key={`${item.company}-${item.period}`}>
                    <button
                      type="button"
                      onClick={() => setExpandedIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center gap-3.5 px-3.5 py-3 text-left transition-colors hover:bg-[#1a1a1d]/75"
                    >
                      {item.logo ? (
                        <img
                          src={item.logo}
                          alt={`${item.company} logo`}
                          width={40}
                          height={40}
                          className="h-10 w-10 shrink-0 rounded-[9px] border border-[#262626] bg-[#141414] object-cover"
                        />
                      ) : (
                        <span
                          aria-hidden="true"
                          className="grid h-10 w-10 shrink-0 place-items-center rounded-[9px] border border-[#262626] bg-[#141414] font-mono text-[12px] text-[#a1a1a1]"
                        >
                          {item.company.slice(0, 1)}
                        </span>
                      )}

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                          <span className="truncate text-[14px] font-medium text-[#ededed]">
                            {item.company}
                          </span>
                          <span className="shrink-0 font-mono text-[11px] tabular-nums text-[#737373]">
                            {item.period}
                          </span>
                        </div>
                        <p className="truncate text-[12.5px] text-[#a1a1a1]">
                          {item.role}
                        </p>
                      </div>
                    </button>

                    <div className="collapse-panel" data-open={isOpen ? "true" : "false"}>
                      <div className="collapse-inner">
                        <div className="border-t border-[#202020] bg-[#0e0e10]/70 px-3.5 py-3 sm:pl-[68px] sm:pr-4">
                          <div className="mb-2 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-[#8a8a8a]">
                            {item.started && <span>Started {item.started}</span>}
                            {item.duration && <span>· {item.duration}</span>}
                            {item.location && <span>· {item.location}</span>}
                          </div>
                          <p className="text-[13px] leading-relaxed text-[#a1a1a1]">
                            {item.summary}
                          </p>
                          {item.stack.length > 0 && (
                            <div className="mt-2.5 flex flex-wrap gap-1.5">
                              {item.stack.map((tech) => (
                                <span
                                  key={tech}
                                  className="rounded-[6px] border border-[#262626] bg-[#161618]/90 px-2 py-0.5 font-mono text-[10.5px] text-[#a1a1a1]"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
          {extraExperiences.length > 0 ? (
            <div className="collapse-panel" data-open={showAll ? "true" : "false"}>
              <div className="collapse-inner">
                <ul className="divide-y divide-[#262626]/80 border-t border-[#262626]/80">
                  {extraExperiences.map((item, extraIdx) => {
                    const idx = extraIdx + previewCount;
                    const isOpen = expandedIdx === idx;
                    return (
                      <li key={`${item.company}-${item.period}`}>
                        <button
                          type="button"
                          onClick={() => setExpandedIdx(isOpen ? null : idx)}
                          aria-expanded={isOpen}
                          className="flex w-full cursor-pointer items-center gap-3.5 px-3.5 py-3 text-left transition-colors hover:bg-[#1a1a1d]/75"
                        >
                          {item.logo ? (
                            <img
                              src={item.logo}
                              alt={`${item.company} logo`}
                              width={40}
                              height={40}
                              className="h-10 w-10 shrink-0 rounded-[9px] border border-[#262626] bg-[#141414] object-cover"
                            />
                          ) : (
                            <span
                              aria-hidden="true"
                              className="grid h-10 w-10 shrink-0 place-items-center rounded-[9px] border border-[#262626] bg-[#141414] font-mono text-[12px] text-[#a1a1a1]"
                            >
                              {item.company.slice(0, 1)}
                            </span>
                          )}
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                              <span className="truncate text-[14px] font-medium text-[#ededed]">{item.company}</span>
                              <span className="shrink-0 font-mono text-[11px] tabular-nums text-[#737373]">{item.period}</span>
                            </div>
                            <p className="truncate text-[12.5px] text-[#a1a1a1]">{item.role}</p>
                          </div>
                        </button>
                        <div className="collapse-panel" data-open={isOpen ? "true" : "false"}>
                          <div className="collapse-inner">
                            <div className="border-t border-[#202020] bg-[#0e0e10]/70 px-3.5 py-3 sm:pl-[68px] sm:pr-4">
                              {item.summary ? (
                                <p className="text-[13px] leading-relaxed text-[#a1a1a1]">{item.summary}</p>
                              ) : null}
                            </div>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          ) : null}
          </div>
          {experiences.length > previewCount ? (
            <div className="border-t border-[#262626]/80 px-3.5 py-2.5">
              <button
                type="button"
                aria-expanded={showAll}
                aria-controls="home-experience-list"
                onClick={() => {
                  setShowAll((value) => !value);
                  setExpandedIdx(null);
                }}
                className="cursor-pointer font-mono text-[11.5px] text-[#a1a1a1] transition-colors hover:text-[#ededed]"
              >
                {showAll ? "Show less" : "Show more"}
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
