"use client";

import { useEffect, useState } from "react";

interface RecommendButtonProps {
  slug: string;
  initialCount: number;
}

export function RecommendButton({ slug, initialCount }: RecommendButtonProps) {
  const storageKey = `rec:${slug}`;
  const [recommended, setRecommended] = useState(false);
  const [count, setCount] = useState(initialCount);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    try {
      setRecommended(window.localStorage.getItem(storageKey) === "1");
    } catch {
      // Ignore storage restrictions.
    }
  }, [storageKey]);

  const toggle = async () => {
    if (pending) return;
    const next = !recommended;
    setPending(true);
    setRecommended(next);
    setCount((prev) => Math.max(0, prev + (next ? 1 : -1)));

    try {
      const res = await fetch(`/api/blogs/${encodeURIComponent(slug)}/recommend`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: next ? "add" : "remove" }),
      });
      if (res.ok) {
        const data = (await res.json()) as { recommendations?: number };
        if (typeof data.recommendations === "number") setCount(data.recommendations);
        try {
          window.localStorage.setItem(storageKey, next ? "1" : "0");
        } catch {
          // Ignore storage restrictions.
        }
      }
    } catch {
      setRecommended(!next);
      setCount((prev) => Math.max(0, prev + (next ? -1 : 1)));
    } finally {
      setPending(false);
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={pending}
      aria-pressed={recommended}
      className={`inline-flex cursor-pointer items-center gap-2 rounded-[10px] border px-3.5 py-2 font-mono text-[12px] transition-all duration-200 disabled:opacity-60 ${
        recommended
          ? "border-[#ededed] bg-[#ededed] text-[#0a0a0a]"
          : "border-[#333333] bg-[#141416]/90 text-[#ededed] hover:border-[#ededed]"
      }`}
    >
      <span aria-hidden="true">▲</span>
      <span>{recommended ? "recommended" : "recommend"}</span>
      <span className="tabular-nums opacity-80">({count})</span>
    </button>
  );
}
