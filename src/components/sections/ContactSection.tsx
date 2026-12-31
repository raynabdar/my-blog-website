import { PROFILE } from "@/data/portfolio";

export function ContactSection() {
  return (
    <section id="contact" aria-label="Contact" className="space-y-4">
      <div className="surface-card rounded-[14px] border border-[#262626] p-5">
        <p className="mb-2 font-mono text-[11px] uppercase text-[#737373]">email</p>
        <a
          href={`mailto:${PROFILE.email}`}
          className="text-[15px] text-[#ededed] transition-colors hover:text-white"
        >
          {PROFILE.email} ↗
        </a>
      </div>
    </section>
  );
}
