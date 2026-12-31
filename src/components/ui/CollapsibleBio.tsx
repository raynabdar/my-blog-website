"use client";

import { useId, useState } from "react";

export function CollapsibleBio({ text }: { text: string }) {
  const [expanded, setExpanded] = useState(false);
  const bioId = useId();

  return (
    <div className="mb-6 max-w-[640px]">
      <p
        id={bioId}
        className={`overflow-hidden text-[14px] leading-relaxed text-[#a1a1a1] transition-[max-height] duration-300 ease-out sm:text-[14.5px] ${
          expanded ? "max-h-[40rem]" : "max-h-[4.7em] sm:max-h-[6.2em]"
        }`}
      >
        {text}
      </p>
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={bioId}
        onClick={() => setExpanded((value) => !value)}
        className="mt-2 cursor-pointer font-mono text-[11.5px] text-[#a1a1a1] transition-colors hover:text-[#ededed]"
      >
        {expanded ? "See less" : "See more"}
      </button>
    </div>
  );
}
