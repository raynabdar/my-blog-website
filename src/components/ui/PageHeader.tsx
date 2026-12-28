import { MotionReveal } from "@/components/ui/MotionReveal";

export function PageHeader({ title, description }: { title: string; description: string }) {
  return (
    <header className="relative mb-8 overflow-hidden border-b border-[#262626] pb-6">
      <div aria-hidden="true" className="noise-grid pointer-events-none absolute inset-0 -z-10" />
      <MotionReveal>
        <h1 className="display-title max-w-[650px] text-[38px] leading-[0.98] font-semibold text-[#ededed] sm:text-[54px]">
          {title}
        </h1>
        <p className="mt-3.5 max-w-[520px] text-[14.5px] leading-relaxed text-[#a1a1a1]">
          {description}
        </p>
      </MotionReveal>
    </header>
  );
}
