"use client";

import { useState } from "react";
import { PROFILE } from "@/data/portfolio";

const CAL_BOOKING_URL =
  process.env.NEXT_PUBLIC_CAL_BOOKING_URL || "https://cal.com/raynabdar/quick-meet";
const CAL_EMBED_URL = `${CAL_BOOKING_URL}?embed=true&theme=dark&layout=month_view`;

const FALLBACK_SLOTS = ["10:00 UTC", "13:00 UTC", "16:00 UTC", "19:00 UTC", "Email only"];
const TOPICS = ["Product build", "AI workflow", "SaaS advisory", "Engineering role"];

export function ContactSection() {
  const [view, setView] = useState<"calendar" | "brief">("calendar");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(TOPICS[0]);
  const [date, setDate] = useState(() => new Date(Date.now() + 86_400_000).toISOString().slice(0, 10));
  const [slot, setSlot] = useState(FALLBACK_SLOTS[1]);
  const [notes, setNotes] = useState("");
  const [website, setWebsite] = useState("");
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard restrictions.
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          topic,
          date,
          timeSlot: slot,
          notes,
          website,
        }),
      });
      const data = (await res.json()) as {
        error?: string;
        reference?: string;
        date?: string;
        timeSlot?: string;
        fallback?: string;
        mailto?: string;
        to?: string;
      };
      if (data.fallback === "mailto" && data.mailto) {
        window.location.href = data.mailto;
        setStatus("done");
        const recipient = typeof data.to === "string" && data.to.trim() ? data.to.trim() : "";
        setFeedback(
          recipient
            ? `Opening your email app with this brief prefilled for ${recipient}. Send the message to finish.`
            : "Opening your email app with this brief prefilled. Send the message to finish."
        );
        return;
      }
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Could not submit your request.");
        return;
      }
      setStatus("done");
      setFeedback(
        `Brief sent for ${data.date || "TBD"} (${data.timeSlot || "Email only"}). I'll follow up at ${email}.`
      );
      setName("");
      setEmail("");
      setNotes("");
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again.");
    }
  };

  return (
    <section id="contact" aria-label="Book a call" className="space-y-4">
      <div className="surface-card flex flex-col gap-3 rounded-[14px] border border-[#262626] p-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2 font-mono text-[11.5px]">
          <button
            type="button"
            onClick={() => setView("calendar")}
            className={`cursor-pointer rounded-[9px] border px-3 py-1.5 transition-colors ${
              view === "calendar"
                ? "border-[#ededed] bg-[#ededed] text-[#0a0a0a]"
                : "border-[#2a2a2e] bg-[#161618]/90 text-[#a1a1a1] hover:border-[#444444] hover:text-[#ededed]"
            }`}
          >
            Cal.com Scheduler
          </button>
          <button
            type="button"
            onClick={() => setView("brief")}
            className={`cursor-pointer rounded-[9px] border px-3 py-1.5 transition-colors ${
              view === "brief"
                ? "border-[#ededed] bg-[#ededed] text-[#0a0a0a]"
                : "border-[#2a2a2e] bg-[#161618]/90 text-[#a1a1a1] hover:border-[#444444] hover:text-[#ededed]"
            }`}
          >
            Send a brief
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 font-mono text-[11.5px]">
          <button
            type="button"
            onClick={copyEmail}
            className="cursor-pointer rounded-[9px] border border-[#262626] bg-[#161618]/90 px-2.5 py-1.5 text-[#a1a1a1] transition-colors hover:border-[#444444] hover:text-[#ededed]"
          >
            {copied ? "[copied email]" : PROFILE.email}
          </button>
          <a
            href={CAL_BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-[9px] border border-[#34343a] bg-[#1c1c20]/90 px-2.5 py-1.5 text-[#ededed] transition-colors hover:border-[#ededed]"
          >
            Open Cal.com ↗
          </a>
        </div>
      </div>

      {view === "calendar" ? (
        <div className="surface-card overflow-hidden rounded-[14px] border border-[#262626] bg-[#0b0b0c]">
          <iframe
            src={CAL_EMBED_URL}
            title="Book a quick meet with Rayn Abdar"
            loading="lazy"
            className="h-[640px] w-full border-0 sm:h-[680px]"
            allow="camera; microphone; fullscreen"
          />
        </div>
      ) : (
        <div className="surface-card rounded-[14px] border border-[#262626] p-4 sm:p-5">
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              className="hidden"
              aria-hidden="true"
            />

            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block font-mono text-[11px] uppercase text-[#737373]">
                  name
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="w-full rounded-[10px] border border-[#262626] bg-[#0a0a0a]/90 px-3 py-2 text-[13.5px] text-[#ededed] placeholder:text-[#525252] focus:border-[#ededed] focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block font-mono text-[11px] uppercase text-[#737373]">
                  email
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className="w-full rounded-[10px] border border-[#262626] bg-[#0a0a0a]/90 px-3 py-2 text-[13.5px] text-[#ededed] placeholder:text-[#525252] focus:border-[#ededed] focus:outline-none"
                />
              </label>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block font-mono text-[11px] uppercase text-[#737373]">
                  topic
                </span>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full rounded-[10px] border border-[#262626] bg-[#0a0a0a]/90 px-3 py-2 text-[13.5px] text-[#ededed] focus:border-[#ededed] focus:outline-none"
                >
                  {TOPICS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="mb-1.5 block font-mono text-[11px] uppercase text-[#737373]">
                  preferred date
                </span>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-[10px] border border-[#262626] bg-[#0a0a0a]/90 px-3 py-2 font-mono text-[12.5px] text-[#ededed] focus:border-[#ededed] focus:outline-none"
                />
              </label>
            </div>

            <div>
              <span className="mb-1.5 block font-mono text-[11px] uppercase text-[#737373]">
                preferred time
              </span>
              <div className="flex flex-wrap gap-2">
                {FALLBACK_SLOTS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setSlot(item)}
                    className={`cursor-pointer rounded-[9px] border px-2.5 py-1 font-mono text-[11.5px] transition-colors ${
                      slot === item
                        ? "border-[#ededed] bg-[#ededed] text-[#0a0a0a]"
                        : "border-[#262626] bg-[#161618]/90 text-[#a1a1a1] hover:border-[#444444] hover:text-[#ededed]"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <label className="block">
              <span className="mb-1.5 block font-mono text-[11px] uppercase text-[#737373]">
                project note
              </span>
              <textarea
                required
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="What are we building together, and what timeline are you targeting?"
                className="w-full resize-y rounded-[10px] border border-[#262626] bg-[#0a0a0a]/90 px-3 py-2 text-[13.5px] text-[#ededed] placeholder:text-[#525252] focus:border-[#ededed] focus:outline-none"
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex items-center gap-4 font-mono text-[11.5px] text-[#737373]">
                <a href={PROFILE.socials.github} target="_blank" rel="me noopener noreferrer" className="hover:text-[#ededed]">
                  GitHub ↗
                </a>
                <a href={PROFILE.socials.linkedin} target="_blank" rel="me noopener noreferrer" className="hover:text-[#ededed]">
                  LinkedIn ↗
                </a>
                <a href={PROFILE.socials.x} target="_blank" rel="me noopener noreferrer" className="hover:text-[#ededed]">
                  X ↗
                </a>
              </div>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full cursor-pointer rounded-[10px] bg-[#ededed] px-4 py-2 font-mono text-[12px] font-medium text-[#0a0a0a] transition-colors hover:bg-white disabled:opacity-60 sm:w-auto"
              >
                {status === "submitting" ? "sending..." : "send brief ->"}
              </button>
            </div>
          </form>

          {feedback && (
            <p
              role="status"
              className={`mt-4 border-t border-[#262626] pt-3 font-mono text-[11.5px] ${
                status === "error" ? "text-red-400" : "text-[#c4c4c4]"
              }`}
            >
              {feedback}
            </p>
          )}
        </div>
      )}
    </section>
  );
}
