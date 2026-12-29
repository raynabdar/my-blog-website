import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { CERTIFICATIONS } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Certifications",
  description: "Selected professional credentials and formal engineering certifications earned by Rayn Abdar.",
  alternates: { canonical: "/certifications" },
};

export default function CertificationsPage() {
  return (
    <>
      <PageHeader title="Always learning, visibly." description="Selected formal training and professional credentials supporting a practical engineering toolkit." />
      {CERTIFICATIONS.length === 0 ? (
        <div className="surface-card rounded-[14px] border border-[#262626] p-8 text-center font-mono text-[12px] text-[#737373]">
          Certifications coming soon.
        </div>
      ) : (
      <div className="grid gap-3 sm:grid-cols-2">
        {CERTIFICATIONS.map((cert, idx) => (
          <MotionReveal key={cert.title} delay={idx * 0.07}>
            <article className="surface-card h-full rounded-[14px] border border-[#262626] p-5 transition-colors hover:border-[#444444]">
              <div className="mb-8 flex items-start justify-between"><span className="font-mono text-[11px] text-[#737373]">0{idx + 1}</span><span className="rounded-full border border-[#333333] px-2 py-0.5 font-mono text-[10.5px] text-[#a1a1a1]">{cert.year}</span></div>
              <h2 className="text-[17px] font-semibold text-[#ededed]">{cert.title}</h2>
              <p className="mt-1 text-[13px] text-[#a1a1a1]">{cert.issuer}</p>
              {cert.credential && <p className="mt-5 font-mono text-[10.5px] text-[#737373]">{cert.credential}</p>}
            </article>
          </MotionReveal>
        ))}
      </div>
      )}
    </>
  );
}
