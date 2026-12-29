"use client";

interface ShowMoreToggleProps {
  expanded: boolean;
  controlsId: string;
  onToggle: () => void;
  moreLabel?: string;
  lessLabel?: string;
}

export function ShowMoreToggle({
  expanded,
  controlsId,
  onToggle,
  moreLabel = "Show more",
  lessLabel = "Show less",
}: ShowMoreToggleProps) {
  return (
    <button
      type="button"
      aria-expanded={expanded}
      aria-controls={controlsId}
      onClick={onToggle}
      className="mt-3 cursor-pointer font-mono text-[11.5px] text-[#a1a1a1] transition-colors hover:text-[#ededed]"
    >
      {expanded ? lessLabel : moreLabel}
    </button>
  );
}
