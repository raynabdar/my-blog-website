"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export interface FooterLinkItem {
  label: string;
  href: string;
  external?: boolean;
}

interface AsciiEditorialShowcaseProps {
  brandName?: string;
  siteLinks?: FooterLinkItem[];
  connectLinks?: FooterLinkItem[];
  officialSiteUrl?: string;
  bookingEmail?: string;
}

function formatDhakaTime(date: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Dhaka",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).format(date);
}

function FooterLink({ item }: { item: FooterLinkItem }) {
  const className =
    "inline-flex items-center gap-1 text-sm text-[#a1a1a1] transition-colors hover:text-[#ededed] hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a78bfa]/50";

  return item.external ? (
    <a href={item.href} target="_blank" rel="noreferrer noopener" className={className}>
      {item.label}
      <span aria-hidden="true" className="font-mono text-[10px] opacity-60">
        ↗
      </span>
    </a>
  ) : (
    <Link href={item.href} className={className}>
      {item.label}
    </Link>
  );
}

export function AsciiEditorialShowcase({
  brandName = "RAYN",
  siteLinks = [
    { label: "Home", href: "/" },
    { label: "Projects", href: "/projects" },
    { label: "Experience", href: "/experience" },
    { label: "Blogs", href: "/blogs" },
    { label: "Records", href: "/records" },
  ],
  connectLinks = [],
  officialSiteUrl = "https://www.raynabdar.me",
  bookingEmail = "hey@raynabdar.me",
}: AsciiEditorialShowcaseProps) {
  const [dhakaTime, setDhakaTime] = useState("--:--:--");
  const displayBrand = brandName.trim() || "RAYN";

  useEffect(() => {
    const updateTime = () => setDhakaTime(formatDhakaTime(new Date()));
    updateTime();
    const timer = window.setInterval(updateTime, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <footer
      aria-label={`${displayBrand} site footer`}
      className="ascii-footer relative w-full overflow-x-clip border-t border-[#262626] px-2 antialiased"
    >
      <div className="w-full border-b border-[#262626]">
        <div
          aria-hidden="true"
          className="mx-auto h-8 w-full border-x border-[#262626] md:max-w-3xl"
          style={{
            backgroundImage:
              "repeating-linear-gradient(-45deg, rgba(255,255,255,0.06) 0, rgba(255,255,255,0.06) 1px, transparent 1px, transparent 10px)",
          }}
        />
      </div>

      <div className="w-full border-b border-[#262626]">
        <div className="mx-auto grid w-full grid-cols-2 border-x border-[#262626] md:max-w-3xl md:grid-cols-4">
          <section className="flex flex-col gap-3 border-r border-b border-[#262626] p-4 md:col-span-2 md:border-b-0">
            <h2 className="font-mono text-[10px] font-medium uppercase tracking-wider text-[#737373]">
              Index
            </h2>
            <nav aria-label="Footer navigation">
              <ul className="flex flex-wrap gap-x-4 gap-y-1.5">
                {siteLinks.map((item) => (
                  <li key={item.label}>
                    <FooterLink item={item} />
                  </li>
                ))}
              </ul>
            </nav>
          </section>

          <section className="flex flex-col gap-3 border-b border-[#262626] p-4 md:col-span-2 md:border-b-0">
            <h2 className="font-mono text-[10px] font-medium uppercase tracking-wider text-[#737373]">
              Connect
            </h2>
            <ul className="flex flex-wrap gap-x-4 gap-y-1.5">
              {connectLinks.map((item) => (
                <li key={item.label}>
                  <FooterLink item={item} />
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <div className="w-full border-b border-[#262626]">
        <div className="mx-auto flex w-full flex-wrap items-center justify-between gap-3 border-x border-[#262626] px-4 py-3 font-mono text-[11px] md:max-w-3xl">
          <a
            href={officialSiteUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="text-[#a1a1a1] transition-colors hover:text-[#ededed]"
          >
            raynabdar.me ↗
          </a>
          <time aria-label="Current time in Bangladesh" className="tabular-nums text-[#a1a1a1]">
            DHAKA {dhakaTime} BD
          </time>
          <a
            href={`mailto:${bookingEmail}?subject=Book%20a%20call`}
            className="inline-flex h-7 items-center border border-[#55555a] px-2.5 text-[10px] uppercase tracking-wider text-[#ededed] transition-colors hover:border-[#ededed] hover:bg-white/[0.06]"
          >
            Book a call ↗
          </a>
        </div>
      </div>

      <div aria-hidden="true" className="h-6 sm:h-4" />
    </footer>
  );
}

export default AsciiEditorialShowcase;
