"use client";

import { useState } from "react";
import type { ContributionResult } from "@/types/portfolio";

const LEVEL_COLORS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "bg-[#161b22]",
  1: "bg-[#0e4429]",
  2: "bg-[#006d32]",
  3: "bg-[#26a641]",
  4: "bg-[#39d353]",
};

export function ContributionGraph({ data }: { data: ContributionResult }) {
  const [tooltip, setTooltip] = useState("hover a square");

  return (
    <div className="surface-card rounded-[14px] border border-[#262626] px-4 py-3.5">
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <div className="text-[12.5px] text-[#a1a1a1]">
          <strong className="font-medium text-[#ededed]">{data.total.toLocaleString()}</strong> contributions in the last six months
        </div>
        <div className="min-h-4 text-right font-mono text-[11px] text-[#a1a1a1]">{tooltip}</div>
      </div>

      <div className="overflow-x-auto pb-0.5">
        <div aria-label="Contribution graph" className="grid min-w-[480px] grid-cols-[repeat(26,minmax(0,1fr))] gap-[3px]">
          {data.weeks.map((week, wIdx) => (
            <div key={wIdx} className="grid grid-rows-7 gap-[3px]">
              {week.map((day) => {
                const formatted = new Date(day.date).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                });
                return (
                  <div
                    key={day.date}
                    onMouseEnter={() =>
                      setTooltip(`${day.count} contribution${day.count === 1 ? "" : "s"} on ${formatted}`)
                    }
                    onMouseLeave={() => setTooltip("hover a square")}
                    className={`aspect-square w-full rounded-[2px] transition-colors hover:outline hover:outline-1 hover:outline-[#ededed] ${LEVEL_COLORS[day.level]}`}
                  />
                );
              })}
            </div>
          ))}
        </div>

        <div className="mt-2 grid min-w-[480px] grid-cols-6 font-mono text-[11px] text-[#737373]">
          {data.months.map((m, idx) => (
            <span key={`${m}-${idx}`}>{m}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
