import Link from "next/link";
import DitherVeil from "@/components/ui/DitherVeil";

const LINKS = [
  { label: "home", href: "/" },
  { label: "projects", href: "/projects" },
  { label: "experience", href: "/experience" },
  { label: "blogs", href: "/blogs" },
  { label: "records", href: "/records" },
  { label: "newsletter", href: "/newsletter" },
  { label: "contact", href: "/contact" },
];

export default function NotFound() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0b0b0c]">
      <div className="absolute inset-0">
        <DitherVeil
          src="/images/falcon.jpeg"
          pattern="bayer"
          pixelSize={2}
          inkColor="#0b0b0c"
          paperColor="#f4f1ea"
          revealRadius={105}
          softness={0.45}
          linger={0.7}
          fit="cover"
          rimColor="#a78bfa"
          palette="duotone"
          levels={2}
          contrast={1.15}
          brightness={0}
          rim={0}
          reverse={false}
          wander
          clickBurst
          trackWindow
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#0b0b0c]/50"
      />

      <div className="relative z-10 mx-auto flex max-w-[680px] flex-col items-center px-6 text-center">
        <p className="mb-3 font-mono text-[11.5px] uppercase tracking-[0.26em] text-[#a1a1a1]">
          signal lost · route missing
        </p>
        <h1 className="display-title select-none text-[88px] leading-none font-semibold text-[#f4f1ea] sm:text-[132px]">
          404
        </h1>
        <p className="mt-4 max-w-[420px] text-[14.5px] leading-relaxed text-[#d4d4d4]">
          This page slipped out of range. Move your cursor to reveal the falcon, or jump back into any section below.
        </p>

        <nav
          aria-label="404 navigation"
          className="surface-card mt-8 flex flex-wrap items-center justify-center gap-2 rounded-[14px] border border-[#2f2f33]/85 p-2.5"
        >
          {LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-[9px] border border-transparent px-3 py-1.5 font-mono text-[12px] text-[#c4c4c4] transition-colors duration-200 hover:border-[#3f3f46] hover:bg-[#1c1c20]/90 hover:text-[#f4f1ea]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
