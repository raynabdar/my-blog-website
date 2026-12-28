"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import type { BlogPost } from "@/types/portfolio";

interface BlogsBrowserProps {
  initialPosts: BlogPost[];
}

const PRIMARY_TAGS = ["science", "tech", "nanotech", "hardware"] as const;

export function BlogsBrowser({ initialPosts }: BlogsBrowserProps) {
  const [activeTag, setActiveTag] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [tagModalOpen, setTagModalOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!tagModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setTagModalOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [tagModalOpen]);

  const allTagCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const post of initialPosts) {
      const seen = new Set<string>();
      const cat = post.category.trim().toLowerCase();
      if (cat && cat !== "journal") seen.add(cat);
      for (const raw of post.tags) {
        const t = raw.trim().toLowerCase();
        if (t && t !== "journal") seen.add(t);
      }
      for (const key of seen) {
        map.set(key, (map.get(key) || 0) + 1);
      }
    }
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, [initialPosts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return initialPosts.filter((post) => {
      const postTags = new Set(
        [post.category, ...post.tags]
          .map((t) => t.trim().toLowerCase())
          .filter((t) => t && t !== "journal")
      );
      if (activeTag !== "all" && !postTags.has(activeTag)) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [initialPosts, activeTag, query]);

  const handleSearchClick = () => {
    if (!query.trim()) {
      setTagModalOpen(true);
      return;
    }
    inputRef.current?.focus();
  };

  return (
    <div>
      <div className="surface-card mb-6 flex flex-col gap-3 rounded-[14px] border border-[#262626] p-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2 font-mono text-[11.5px]">
          <button
            type="button"
            onClick={() => setActiveTag("all")}
            className={`cursor-pointer rounded-[9px] border px-2.5 py-1.5 transition-colors ${
              activeTag === "all"
                ? "border-[#ededed] bg-[#ededed] text-[#0a0a0a]"
                : "border-[#2a2a2e] bg-[#161618]/90 text-[#a1a1a1] hover:border-[#4a4a52] hover:text-[#ededed]"
            }`}
          >
            all ({initialPosts.length})
          </button>

          {PRIMARY_TAGS.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setActiveTag(tag)}
              className={`cursor-pointer rounded-[9px] border px-2.5 py-1.5 transition-colors ${
                activeTag === tag
                  ? "border-[#ededed] bg-[#ededed] text-[#0a0a0a]"
                  : "border-[#2a2a2e] bg-[#161618]/90 text-[#a1a1a1] hover:border-[#4a4a52] hover:text-[#ededed]"
              }`}
            >
              {tag}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setTagModalOpen(true)}
            className={`cursor-pointer rounded-[9px] border px-2.5 py-1.5 transition-colors ${
              activeTag !== "all" && !PRIMARY_TAGS.includes(activeTag as (typeof PRIMARY_TAGS)[number])
                ? "border-[#ededed] bg-[#ededed] text-[#0a0a0a]"
                : "border-[#34343a] bg-[#1c1c20]/90 text-[#d4d4d4] hover:border-[#ededed] hover:text-white"
            }`}
          >
            {activeTag !== "all" && !PRIMARY_TAGS.includes(activeTag as (typeof PRIMARY_TAGS)[number])
              ? `${activeTag}`
              : "view more"}
          </button>
        </div>

        <div className="flex items-center gap-2">
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search posts..."
            aria-label="Search blogs"
            className="h-9 w-full rounded-[10px] border border-[#2a2a2e] bg-[#0b0b0c]/90 px-3 font-mono text-[12px] text-[#ededed] placeholder:text-[#737373] transition-colors focus:border-[#ededed] focus:outline-none sm:w-44"
          />
          <button
            type="button"
            onClick={handleSearchClick}
            title={query.trim() ? "Search posts" : "Choose a tag"}
            aria-label={query.trim() ? "Search posts" : "Open tag selector"}
            className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-[10px] bg-white text-[#0a0a0a] transition-colors hover:bg-[#f4f1ea]"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
          </button>
        </div>
      </div>

      {initialPosts.length === 0 ? (
        <div className="surface-card rounded-[14px] border border-[#262626] p-10 text-center">
          <p className="text-[15px] font-medium text-[#ededed]">No blogs published yet.</p>
          <p className="mt-2 font-mono text-[12px] text-[#737373]">
            Add Markdown posts inside content/blogs/ and push to GitHub. See blogdirection.md for formatting and tag instructions.
          </p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="surface-card rounded-[14px] border border-[#262626] p-8 text-center text-[13.5px] text-[#a1a1a1]">
          No posts match your current filter.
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
                className="surface-card rounded-[14px] border border-[#262626] p-5 transition-colors hover:border-[#3e3e46]"
              >
                <Link href={`/blogs/${post.slug}`} className="group block">
                  <div className="mb-2 flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#737373]">
                    <span>{dateLabel}</span>
                    <span>·</span>
                    <span>{post.readingTime}</span>
                    <span className="ml-auto tabular-nums text-[#d4d4d4]">
                      ▲ {post.recommendations} rec
                    </span>
                  </div>
                  <h2 className="text-[19px] font-semibold tracking-tight text-[#ededed] group-hover:underline group-hover:underline-offset-4">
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

      {tagModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="tag-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setTagModalOpen(false);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-5 backdrop-blur-sm"
        >
          <div className="modal-animate surface-card w-full max-w-[460px] rounded-[18px] border border-[#34343a] p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between gap-3 border-b border-[#262626]/80 pb-3">
              <div>
                <h3 id="tag-modal-title" className="text-[16px] font-semibold tracking-tight text-[#ededed]">
                  Select blog tag
                </h3>
                <p className="mt-0.5 text-[12.5px] text-[#8a8a8a]">
                  Tags are automatically discovered from content/blogs/*.md.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setTagModalOpen(false)}
                className="cursor-pointer rounded-[8px] border border-[#2c2c32] bg-[#18181b]/90 px-2.5 py-1 font-mono text-[11.5px] text-[#a1a1a1] transition-colors hover:border-[#ededed] hover:text-[#ededed]"
              >
                [close]
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setActiveTag("all");
                  setTagModalOpen(false);
                }}
                className={`cursor-pointer rounded-[10px] border px-3 py-1.5 font-mono text-[12px] transition-colors ${
                  activeTag === "all"
                    ? "border-white bg-white text-[#0a0a0a]"
                    : "border-[#2a2a2e] bg-[#161618]/90 text-[#c4c4c4] hover:border-[#ededed]"
                }`}
              >
                all ({initialPosts.length})
              </button>
              {allTagCounts.map(([tag, count]) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => {
                    setActiveTag(tag);
                    setTagModalOpen(false);
                  }}
                  className={`cursor-pointer rounded-[10px] border px-3 py-1.5 font-mono text-[12px] transition-colors ${
                    activeTag === tag
                      ? "border-white bg-white text-[#0a0a0a]"
                      : "border-[#2a2a2e] bg-[#161618]/90 text-[#c4c4c4] hover:border-[#ededed] hover:text-white"
                  }`}
                >
                  {tag} <span className="opacity-60">({count})</span>
                </button>
              ))}
              {allTagCounts.length === 0 && (
                <p className="w-full pt-2 font-mono text-[11.5px] text-[#737373]">
                  No tags created yet. Add &quot;tags: Science, Tech&quot; in a blog frontmatter block.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
