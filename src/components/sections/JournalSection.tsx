"use client";

import Link from "next/link";
import type { BlogPost } from "@/types/portfolio";

interface JournalSectionProps {
  initialPosts: BlogPost[];
}

export function JournalSection({ initialPosts }: JournalSectionProps) {
  return (
    <section id="blogs" aria-labelledby="blogs-heading" className="mb-12">
      <div className="mb-3.5 flex items-baseline justify-between gap-3">
        <h2
          id="blogs-heading"
          className="font-mono text-[13px] font-medium lowercase tracking-wide text-[#737373]"
        >
          blogs
        </h2>
        <Link
          href="/blogs"
          className="font-mono text-[11.5px] text-[#737373] transition-colors hover:text-[#ededed]"
        >
          view all -&gt;
        </Link>
      </div>

      <div className="surface-card overflow-hidden rounded-[14px] border border-[#262626]">
        {initialPosts.length === 0 ? (
          <div className="px-5 py-7 text-center">
            <p className="text-[14px] font-medium text-[#ededed]">No blog posts published yet.</p>
            <p className="mt-1.5 font-mono text-[12px] text-[#737373]">
              Push a Markdown file to content/blogs/ following blogdirection.md to publish live.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[#262626]/80">
            {initialPosts.slice(0, 5).map((post) => (
              <Link
                key={post.slug}
                href={`/blogs/${post.slug}`}
                className="group flex flex-col gap-1.5 px-4 py-3.5 transition-colors hover:bg-[#1a1a1d]/75 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="truncate text-[14.5px] font-medium text-[#ededed] group-hover:underline group-hover:underline-offset-3">
                      {post.title}
                    </span>
                  </div>
                  <p className="mt-1 truncate text-[12.5px] text-[#a1a1a1]">{post.excerpt}</p>
                </div>

                <div className="flex shrink-0 items-center gap-3 font-mono text-[11px] tabular-nums text-[#737373]">
                  <span>{post.readingTime}</span>
                  <span className="text-[#c4c4c4]">▲ {post.recommendations}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
