"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function MotionReveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !ref.current) return;

    gsap.fromTo(
      ref.current,
      { y: 18, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.75, delay, ease: "power3.out" }
    );
  }, [delay]);

  return <div ref={ref} className={`motion-reveal ${className}`}>{children}</div>;
}
