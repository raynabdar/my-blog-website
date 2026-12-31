"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { BlogPost } from "@/types/portfolio";

interface BlogsBrowserProps {
  initialPosts: BlogPost[];
}

export function BlogsBrowser({ initialPosts }: BlogsBrowserProps) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return initialPosts;
    return initialPosts.filter(
      (post) =>
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q)
    );
  }, [initialPosts, query]);

  return (
    <div>
      <div className="surface-card mb-6 rounded-[14px] border border-[#262626] p-3.5">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search posts..."
          aria-label="Search blogs"
          className="h-9 w-full rounded-[10px] border border-[#2a2a2e] bg-[#0b0b0c]/90 px-3 font-mono text-[12px] text-[#ededed] placeholder:text-[#737373] transition-colors focus:border-[#ededed] focus:outline-none"
        />
      </div>

      {initialPosts.length === 0 ? (
        <div className="surface-card rounded-[14px] border border-[#262626] p-10 text-center">
          <p className="text-[15px] font-medium text-[#ededed]">No blogs published yet.</p>
          <p className="mt-2 font-mono text-[12px] text-[#737373]">
            Add Markdown posts inside content/blogs/ and push to GitHub.
          </p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="surface-card rounded-[14px] border border-[#262626] p-8 text-center text-[13.5px] text-[#a1a1a1]">
          No posts match your search.
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((post) => {
            const dateLabel = new Date(post.publishedAt).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            });
            return (
              <article
                key={post.slug}
                className="surface-card rounded-[14px] border border-[#262626] p-5"
              >
                <Link href={`/blogs/${post.slug}`} className="block">
                  <div className="mb-2 flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#737373]">
                    <span>{dateLabel}</span>
                    <span>·</span>
                    <span>{post.readingTime}</span>
                    <span className="ml-auto tabular-nums text-[#d4d4d4]">
                      ▲ {post.recommendations} rec
                    </span>
                  </div>
                  <h2 className="text-[19px] font-semibold tracking-tight text-[#ededed]">
                    {post.title}
                  </h2>
                  <p className="mt-2 max-w-[640px] text-[14px] leading-relaxed text-[#a1a1a1]">
                    {post.excerpt}
                  </p>
                </Link>
              </article>
            );
          })}
        </div>
      )}

    </div>
  );
}
