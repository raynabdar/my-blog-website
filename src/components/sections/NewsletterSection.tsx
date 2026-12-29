"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export function NewsletterSection({ standalone = false }: { standalone?: boolean }) {
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [mode, setMode] = useState<"subscribe" | "unsubscribe">("subscribe");
  const [count, setCount] = useState<number | null>(null);
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    let active = true;
    fetch("/api/newsletter", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { count?: number | null } | null) => {
        if (active && typeof data?.count === "number") setCount(data.count);
        else if (active) setCount(null);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setMessage("");

    try {
      const res = await fetch("/api/newsletter", {
        method: mode === "unsubscribe" ? "DELETE" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, company }),
      });
      const data = (await res.json()) as {
        error?: string;
        alreadySubscribed?: boolean;
        emailSent?: boolean;
        count?: number | null;
      };
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error || "Could not process request. Try again.");
        return;
      }
      if (typeof data.count === "number") setCount(data.count);
      else setCount(null);
      setStatus("done");
      if (mode === "unsubscribe") {
        setMessage("Removed from the list. You won't receive future dispatches.");
      } else if (data.alreadySubscribed) {
        setMessage("You are already subscribed. Thanks for reading.");
      } else if (data.emailSent) {
        setMessage("Subscribed and welcome email sent. Check your inbox.");
      } else {
        setMessage("Subscribed. You'll get quiet notes when new builds or essays drop.");
      }
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  };

  return (
    <section
      id="newsletter"
      aria-labelledby="newsletter-heading"
      className={standalone ? "" : "mb-12"}
    >
      {!standalone && (
        <div className="mb-3.5 flex items-baseline justify-between gap-3">
          <h2
            id="newsletter-heading"
            className="font-mono text-[13px] font-medium lowercase tracking-wide text-[#737373]"
          >
            newsletter
          </h2>
          <Link
            href="/newsletter"
            className="font-mono text-[11.5px] text-[#737373] transition-colors hover:text-[#ededed]"
          >
            open page -&gt;
          </Link>
        </div>
      )}

      <div className="surface-card rounded-[14px] border border-[#262626] p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-[16px] font-semibold tracking-tight text-[#ededed]">
              Short dispatches on shipping AI products &amp; clean software.
            </p>
            <p className="mt-1.5 text-[13.5px] text-[#a1a1a1]">
              No noise, no spam—just practical essays and release logs once or twice a month.
            </p>
          </div>
          {count !== null && (
            <span className="shrink-0 rounded-[8px] border border-[#2a2a2e] bg-[#161618]/90 px-2.5 py-1 font-mono text-[11px] tabular-nums text-[#a1a1a1]">
              {count} subscriber{count === 1 ? "" : "s"}
            </span>
          )}
        </div>

        <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-2.5 sm:flex-row">
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="hidden"
            aria-hidden="true"
          />
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@domain.com"
            aria-label="Email address"
            className="min-w-0 flex-1 rounded-[10px] border border-[#262626] bg-[#0a0a0a]/90 px-3.5 py-2 font-mono text-[12.5px] text-[#ededed] placeholder:text-[#737373] focus:border-[#ededed] focus:outline-none"
          />
          <button
            type="submit"
            disabled={status === "submitting"}
            className="shrink-0 cursor-pointer rounded-[10px] bg-[#ededed] px-4 py-2 font-mono text-[12px] font-medium text-[#0a0a0a] transition-colors hover:bg-white disabled:opacity-60"
          >
            {status === "submitting"
              ? "saving..."
              : mode === "unsubscribe"
                ? "unsubscribe"
                : "subscribe ->"}
          </button>
        </form>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#737373]">
          <span>
            {message ? (
              <span role="status" className={status === "error" ? "text-red-400" : "text-[#c4c4c4]"}>
                {message}
              </span>
            ) : (
              "Unsubscribe anytime."
            )}
          </span>
          <button
            type="button"
            onClick={() => {
              setMode((m) => (m === "subscribe" ? "unsubscribe" : "subscribe"));
              setMessage("");
            }}
            className="cursor-pointer transition-colors hover:text-[#ededed]"
          >
            {mode === "subscribe" ? "unsubscribe?" : "back to subscribe"}
          </button>
        </div>
      </div>
    </section>
  );
}
