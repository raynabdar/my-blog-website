import type { ContributionDay, ContributionResult } from "@/types/portfolio";

function generateFallbackContributions(): ContributionResult {
  const days: ContributionDay[] = [];
  const totalDays = 26 * 7;
  const end = new Date();
  const start = new Date(end.getTime() - (totalDays - 1) * 86_400_000);

  let seed = 4219;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  let total = 0;
  for (let i = 0; i < totalDays; i++) {
    const d = new Date(start.getTime() + i * 86_400_000);
    const r = rand();
    let level: 0 | 1 | 2 | 3 | 4 = 0;
    let count = 0;

    if (r > 0.18) {
      if (r > 0.86) { level = 4; count = 11 + Math.floor(rand() * 8); }
      else if (r > 0.65) { level = 3; count = 6 + Math.floor(rand() * 5); }
      else if (r > 0.4) { level = 2; count = 3 + Math.floor(rand() * 3); }
      else { level = 1; count = 1 + Math.floor(rand() * 2); }
    }

    total += count;
    days.push({ date: d.toISOString().slice(0, 10), count, level });
  }

  return shapeToWeeks(days, total);
}

function shapeToWeeks(days: ContributionDay[], overrideTotal?: number): ContributionResult {
  const last182 = days.slice(-182);
  const weeks: ContributionDay[][] = [];

  for (let i = 0; i < last182.length; i += 7) {
    weeks.push(last182.slice(i, i + 7));
  }

  const total = overrideTotal ?? last182.reduce((sum, day) => sum + day.count, 0);

  const months: string[] = [];
  for (let i = 0; i < 6; i++) {
    const weekIdx = Math.min(weeks.length - 1, Math.floor((i * weeks.length) / 6));
    const sampleDate = weeks[weekIdx]?.[0]?.date;
    if (sampleDate) {
      months.push(new Date(sampleDate).toLocaleDateString("en-US", { month: "short" }));
    }
  }

  return { total, weeks, months };
}

export async function getGithubContributions(username: string): Promise<ContributionResult> {
  try {
    const res = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return generateFallbackContributions();
    const data = (await res.json()) as { contributions?: ContributionDay[] };
    if (!data.contributions || data.contributions.length === 0) {
      return generateFallbackContributions();
    }
    return shapeToWeeks(data.contributions);
  } catch {
    return generateFallbackContributions();
  }
}
