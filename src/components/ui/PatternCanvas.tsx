"use client";

import { useEffect, useRef } from "react";
import type { PatternType } from "@/types/portfolio";

interface PatternCanvasProps {
  pattern: PatternType;
  width: number;
  height: number;
  animate?: boolean;
  seedOffset?: number;
}

function renderPattern(ctx: CanvasRenderingContext2D, w: number, h: number, pattern: PatternType, t: number) {
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "#111111";
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = "#ededed";
  ctx.fillStyle = "#ededed";
  ctx.lineWidth = Math.max(1, w / 260);

  if (pattern === "nodes") {
    const pts = Array.from({ length: 8 }, (_, i) => ({
      x: w * 0.12 + (i * 0.11 + 0.04 * Math.sin(t + i)) * w,
      y: h * (0.5 + 0.28 * Math.sin(i * 1.4 + t * 0.8)),
    }));
    ctx.strokeStyle = "rgba(237,237,237,0.22)";
    pts.forEach((p, i) => {
      for (let j = i + 1; j < pts.length; j++) {
        if (Math.abs(i - j) <= 2) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(pts[j].x, pts[j].y);
          ctx.stroke();
        }
      }
    });
    ctx.fillStyle = "#ededed";
    pts.forEach((p) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(2, w * 0.008), 0, Math.PI * 2);
      ctx.fill();
    });
  } else if (pattern === "wave") {
    for (let k = 0; k < 4; k++) {
      ctx.beginPath();
      ctx.strokeStyle = k === 0 ? "#ededed" : `rgba(237,237,237,${0.55 - k * 0.12})`;
      for (let x = 0; x <= w; x += 4) {
        const y = h / 2 + Math.sin(x * 0.03 + k * 0.8 + t) * (h * 0.22);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  } else if (pattern === "grid") {
    const cols = 12, rows = 6, cw = w / cols, ch = h / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        ctx.strokeStyle = "rgba(237,237,237,0.12)";
        ctx.strokeRect(c * cw + 2, r * ch + 2, cw - 4, ch - 4);
        if ((r * 7 + c * 3) % 5 === 0) {
          ctx.fillStyle = "rgba(237,237,237,0.85)";
          ctx.fillRect(c * cw + 4, r * ch + 4, cw - 8, ch - 8);
        }
      }
    }
  } else if (pattern === "matrix") {
    ctx.font = `${Math.max(8, Math.floor(h / 7))}px monospace`;
    const chars = "01.:+-*";
    const stepX = Math.max(10, w / 26);
    const stepY = Math.max(10, h / 7);
    for (let y = stepY; y < h; y += stepY) {
      for (let x = 6; x < w - 6; x += stepX) {
        const idx = Math.floor(Math.abs(Math.sin(x * 0.13 + y * 0.21 + t)) * chars.length);
        ctx.fillStyle = idx < 2 ? "#ededed" : "rgba(237,237,237,0.28)";
        ctx.fillText(chars[idx], x, y);
      }
    }
  } else if (pattern === "orbit") {
    const cx = w / 2, cy = h / 2;
    for (let r = 1; r <= 4; r++) {
      ctx.beginPath();
      ctx.strokeStyle = "rgba(237,237,237,0.18)";
      ctx.ellipse(cx, cy, w * 0.1 * r, h * 0.1 * r, 0.2, 0, Math.PI * 2);
      ctx.stroke();
      const angle = t * (0.6 + r * 0.25) + r;
      const px = cx + Math.cos(angle) * (w * 0.1 * r);
      const py = cy + Math.sin(angle) * (h * 0.1 * r);
      ctx.fillStyle = "#ededed";
      ctx.beginPath();
      ctx.arc(px, py, Math.max(2, w * 0.008), 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    const count = 16, bw = (w * 0.76) / count, startX = w * 0.12;
    for (let i = 0; i < count; i++) {
      const val = 0.2 + 0.65 * Math.abs(Math.sin(i * 0.45 + 0.6 + t * 0.5));
      const bh = h * 0.7 * val;
      ctx.fillStyle = i > count - 4 ? "#ededed" : "rgba(237,237,237,0.25)";
      ctx.fillRect(startX + i * bw + 1, h * 0.85 - bh, Math.max(2, bw - 3), bh);
    }
  }
}

export function PatternCanvas({ pattern, width, height, animate = false, seedOffset = 0 }: PatternCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (!animate) {
      renderPattern(ctx, width, height, pattern, seedOffset);
      return;
    }

    let rafId = 0;
    let t = seedOffset;
    const tick = () => {
      t += 0.02;
      renderPattern(ctx, width, height, pattern, t);
      rafId = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(rafId);
  }, [pattern, width, height, animate, seedOffset]);

  return <canvas ref={canvasRef} width={width} height={height} className="block h-full w-full" />;
}
