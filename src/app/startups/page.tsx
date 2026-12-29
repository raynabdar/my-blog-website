import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { STARTUPS } from "@/data/portfolio";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Startups",
  description: "Companies, studios, and products founded or led by Rayn Abdar.",
  path: "/startups",
});

export default function StartupsPage() {
  return (
    <>
      <PageHeader
        title="Companies and studios."
        description="Ventures Rayn Abdar founded or leads, including studios, products, and companies in progress."
      />
      <div className="border-t border-[#262626]">
        {STARTUPS.map((startup, idx) => (
          <MotionReveal key={startup.name} delay={idx * 0.08}>
            <article className="grid gap-4 border-b border-[#262626] py-5 sm:grid-cols-[1fr_180px]">
              <div className="flex items-start gap-3.5">
                {startup.logo ? (
                  <img
                    src={startup.logo}
                    alt={`${startup.name} logo`}
                    width={44}
                    height={44}
                    className="mt-0.5 h-11 w-11 shrink-0 rounded-[9px] border border-[#262626] bg-[#141414] object-cover"
                  />
                ) : null}
                <div>
                <div className="mb-2 flex flex-wrap items-center gap-3">
                  <h2 className="text-[20px] font-semibold text-[#ededed]">{startup.name}</h2>
                  {startup.kind === "studio" && (
                    <span className="rounded-full border border-[#333333] px-2 py-0.5 font-mono text-[10.5px] text-[#a1a1a1]">
                      studio
                    </span>
                  )}
                  {startup.status && (
                    <span className="rounded-full border border-[#333333] px-2 py-0.5 font-mono text-[10.5px] text-[#a1a1a1]">
                      {startup.status}
                    </span>
                  )}
                </div>
                <p className="font-mono text-[11.5px] text-[#737373]">
                  {startup.role}
                  {startup.period ? ` · ${startup.period}` : ""}
                </p>
                {startup.summary && (
                  <p className="mt-3 max-w-[470px] text-[14px] leading-relaxed text-[#a1a1a1]">{startup.summary}</p>
                )}
                {startup.url && (
                  <a
                    href={startup.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-block font-mono text-[11.5px] text-[#ededed] underline underline-offset-4"
                  >
                    {startup.url.replace(/^https?:\/\//, "")} ↗
                  </a>
                )}
                </div>
              </div>
              {startup.metric && (
                <div className="flex items-end sm:justify-end">
                  <span className="font-mono text-[12px] text-[#c4c4c4]">{startup.metric}</span>
                </div>
              )}
            </article>
          </MotionReveal>
        ))}
      </div>
    </>
  );
}
