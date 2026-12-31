import type { ContributionResult } from "@/types/portfolio";

const LEVEL_COLORS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "bg-[#161b22]",
  1: "bg-[#0e4429]",
  2: "bg-[#006d32]",
  3: "bg-[#26a641]",
  4: "bg-[#39d353]",
};

export function ContributionGraph({ data }: { data: ContributionResult }) {
  return (
    <div className="surface-card contribution-graph rounded-[14px] border border-[#262626] px-4 py-3.5">
      <div className="w-full min-w-0 pb-0.5">
        <div aria-label="Contribution graph" className="grid w-full min-w-0 grid-cols-[repeat(26,minmax(0,1fr))] gap-[3px]">
          {data.weeks.map((week, wIdx) => (
            <div key={wIdx} className="grid min-w-0 grid-rows-7 gap-[3px]">
              {week.map((day) => {
                return (
                  <div
                    key={day.date}
                    className={`aspect-square w-full rounded-[2px] ${LEVEL_COLORS[day.level]}`}
                  />
                );
              })}
            </div>
          ))}
        </div>

        <div className="mt-2 grid min-w-0 grid-cols-6 font-mono text-[11px] text-[#737373]">
          {data.months.map((m, idx) => (
            <span key={`${m}-${idx}`}>{m}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
