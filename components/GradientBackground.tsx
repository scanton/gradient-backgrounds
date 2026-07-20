"use client";

import type { CSSProperties } from "react";
import type { Palette } from "@/lib/palettes";

// Layer markup per style; visual definitions live in app/gradients.css
const LAYERS: Record<string, string[]> = {
  aurora: ["blob l1", "blob l2", "blob l3"],
  mesh: ["blob l1", "blob l2", "blob l3", "blob l4"],
  silk: ["sq l1", "sq l2"],
  halo: ["sq l1", "blob l2"],
  tide: ["blob l1", "blob l2", "blob l3"],
  dawn: ["blob l1", "blob l2"],
  lumen: ["blob l1", "blob l2", "blob l3"],
  prism: ["sq l1", "sq l2"],
  nebula: ["blob l1", "blob l2", "blob l3", "blob l4", "blob l5"],
  ripple: ["sq l1", "sq l2", "blob l3"],
};

interface Props {
  styleId: string;
  palette: Palette;
  /** larger of the container's two dimensions, in px — keeps shapes round at any aspect ratio */
  maxDimension: number;
  /** 0–100; 0 pauses, higher is faster and larger movement */
  speed: number;
}

export default function GradientBackground({ styleId, palette, maxDimension, speed }: Props) {
  const [c1, c2, c3, c4, c5] = palette.colors;
  // Linear 0–100; 100 ≈ 4x the original max. The default of 12 sits where the
  // old comfortable pace (~1.65) falls on this line.
  const speedFactor = 0.3 + 11.7 * (speed / 100);
  const vars = {
    "--c1": c1,
    "--c2": c2,
    "--c3": c3,
    "--c4": c4,
    "--c5": c5,
    "--maxd": `${maxDimension}px`,
    "--dur": 1 / speedFactor,
    // anchored so the default (12) matches the old default's movement size
    "--amp": 1 + 0.7 * (speed / 100),
  } as CSSProperties;

  return (
    <div className={`gbg g-${styleId}${speed === 0 ? " paused" : ""}`} style={vars} aria-hidden>
      {(LAYERS[styleId] ?? []).map((cls) => (
        <div key={cls} className={cls} />
      ))}
    </div>
  );
}
