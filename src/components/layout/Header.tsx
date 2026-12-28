"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PROFILE } from "@/data/portfolio";

const NAV_ITEMS = [
  { label: "projects", href: "/projects" },
  { label: "experience", href: "/experience" },
  { label: "blogs", href: "/blogs" },
  { label: "bookshelf", href: "/bookshelf" },
  { label: "records", href: "/records" },
  { label: "newsletter", href: "/newsletter" },
  { label: "contact", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header
      id="top"
      className="relative z-40 mb-8 flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5 border-b border-[#262626]/80 py-3.5"
    >
      <Link
        href="/"
        className="shrink-0 whitespace-nowrap font-mono text-[12px] tracking-tight text-[#ededed] transition-colors duration-200 hover:text-white sm:text-[13px]"
      >
        –;–( + {PROFILE.handle} )
      </Link>

      <nav
        aria-label="Primary navigation"
        className="no-scrollbar -mx-1 flex w-full max-w-full items-center gap-3.5 overflow-x-auto px-1 pb-0.5 sm:mx-0 sm:w-auto sm:gap-4 sm:px-0 sm:pb-0"
      >
        {NAV_ITEMS.map(({ label, href }) => {
          const active = pathname === href || (href === "/blogs" && pathname.startsWith("/blogs/"));
          return (
            <Link
              key={href}
              href={href}
              className={`nav-link shrink-0 font-mono text-[12px] transition-colors duration-200 ${
                active ? "text-[#ededed]" : "text-[#8a8a8a] hover:text-[#ededed]"
              }`}
              data-active={active ? "true" : "false"}
            >
              {label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
