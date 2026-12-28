"use client";

import DitherVeil from "@/components/ui/DitherVeil";

export function BackgroundVeil() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#0b0b0c]"
    >
      <div className="absolute inset-0 opacity-32">
        <DitherVeil
          src="/images/falcon.jpeg"
          pattern="bayer"
          pixelSize={2}
          inkColor="#0b0b0c"
          paperColor="#f4f1ea"
          revealRadius={80}
          softness={0.45}
          linger={0.6}
          fit="cover"
          rimColor="#a78bfa"
          palette="duotone"
          levels={2}
          contrast={1.15}
          brightness={0}
          rim={0}
          reverse={false}
          wander
          clickBurst
          trackWindow
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#0b0b0c]/52 via-[#0b0b0c]/66 to-[#0b0b0c]/90" />
    </div>
  );
}
