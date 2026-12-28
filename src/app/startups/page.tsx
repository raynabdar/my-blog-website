import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { STARTUPS } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Startups",
  description: "Independent software products and startup bets built by Rayn Abdar.",
  alternates: { canonical: "/startups" },
};

export default function StartupsPage() {
  return (
    <>
      <PageHeader title="Small companies, sharp bets." description="Independent products and startup experiments built from a problem, a prototype, and a bias toward shipping." />
      <div className="border-t border-[#262626]">
        {STARTUPS.map((startup, idx) => (
          <MotionReveal key={startup.name} delay={idx * 0.08}>
            <article className="grid gap-4 border-b border-[#262626] py-5 sm:grid-cols-[1fr_180px]">
              <div>
                <div className="mb-2 flex flex-wrap items-center gap-3">
                  <h2 className="text-[20px] font-semibold text-[#ededed]">{startup.name}</h2>
                  <span className="rounded-full border border-[#333333] px-2 py-0.5 font-mono text-[10.5px] text-[#a1a1a1]">{startup.status}</span>
                </div>
                <p className="font-mono text-[11.5px] text-[#737373]">{startup.role} · {startup.period}</p>
                <p className="mt-3 max-w-[470px] text-[14px] leading-relaxed text-[#a1a1a1]">{startup.summary}</p>
              </div>
              <div className="flex items-end sm:justify-end"><span className="font-mono text-[12px] text-[#c4c4c4]">{startup.metric}</span></div>
            </article>
          </MotionReveal>
        ))}
      </div>
    </>
  );
}
