"use client";

import { useState } from "react";
import GradientBackground from "@/components/GradientBackground";
import GreetingCard from "@/components/GreetingCard";
import { GRADIENT_STYLES } from "@/lib/gradients";
import { PALETTES } from "@/lib/palettes";

const MIN_W = 320;
const MAX_W = 1400;
const MIN_H = 240;
const MAX_H = 900;

export default function Home() {
  const [styleId, setStyleId] = useState(GRADIENT_STYLES[0].id);
  const [paletteId, setPaletteId] = useState(PALETTES[0].id);
  const [width, setWidth] = useState(800);
  const [height, setHeight] = useState(520);
  const [speed, setSpeed] = useState(12);
  const [showCard, setShowCard] = useState(true);

  const palette = PALETTES.find((p) => p.id === paletteId) ?? PALETTES[0];
  const style = GRADIENT_STYLES.find((s) => s.id === styleId) ?? GRADIENT_STYLES[0];

  return (
    <div className="flex min-h-screen flex-col bg-neutral-100 text-neutral-900 lg:h-screen lg:flex-row lg:overflow-hidden">
      {/* Sidebar */}
      <aside className="w-full shrink-0 space-y-6 overflow-y-auto border-b border-neutral-200 bg-white p-5 lg:h-full lg:w-[320px] lg:border-b-0 lg:border-r">
        <div>
          <h1 className="text-lg font-bold tracking-tight">Gradient Studio</h1>
          <p className="mt-1 text-xs text-neutral-500">
            Animated gradient backgrounds for digital greeting cards
          </p>
        </div>

        {/* Style picker */}
        <section>
          <h2 className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-400">
            Gradient style
          </h2>
          <div className="grid grid-cols-2 gap-1.5">
            {GRADIENT_STYLES.map((s) => (
              <button
                key={s.id}
                onClick={() => setStyleId(s.id)}
                title={s.description}
                className={`rounded-lg border px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                  s.id === styleId
                    ? "border-neutral-900 bg-neutral-900 text-white"
                    : "border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400"
                }`}
              >
                {s.name}
              </button>
            ))}
          </div>
          <p className="mt-2 min-h-8 text-[11px] leading-snug text-neutral-500">{style.description}</p>
        </section>

        {/* Palette picker */}
        <section>
          <h2 className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-400">
            Color palette
          </h2>
          <div className="grid grid-cols-1 gap-1">
            {PALETTES.map((p) => (
              <button
                key={p.id}
                onClick={() => setPaletteId(p.id)}
                className={`flex items-center gap-2 rounded-lg border px-2 py-1.5 transition-colors ${
                  p.id === paletteId
                    ? "border-neutral-900 bg-neutral-50"
                    : "border-transparent hover:border-neutral-300"
                }`}
              >
                <span className="flex h-5 overflow-hidden rounded-md">
                  {p.colors.map((c) => (
                    <span key={c} className="h-5 w-5" style={{ backgroundColor: c }} />
                  ))}
                </span>
                <span className="truncate text-xs text-neutral-700">{p.name}</span>
              </button>
            ))}
          </div>
        </section>
      </aside>

      {/* Preview area */}
      <main className="flex min-w-0 flex-1 flex-col lg:h-full">
        {/* Controls bar */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-neutral-200 bg-white px-5 py-3">
          <label className="flex items-center gap-3 text-xs font-medium text-neutral-600">
            Width
            <input
              type="range"
              min={MIN_W}
              max={MAX_W}
              value={width}
              onChange={(e) => setWidth(Number(e.target.value))}
              className="w-36 accent-neutral-900"
            />
            <span className="w-14 tabular-nums text-neutral-400">{width}px</span>
          </label>
          <label className="flex items-center gap-3 text-xs font-medium text-neutral-600">
            Height
            <input
              type="range"
              min={MIN_H}
              max={MAX_H}
              value={height}
              onChange={(e) => setHeight(Number(e.target.value))}
              className="w-36 accent-neutral-900"
            />
            <span className="w-14 tabular-nums text-neutral-400">{height}px</span>
          </label>
          <label className="flex items-center gap-3 text-xs font-medium text-neutral-600">
            Speed
            <input
              type="range"
              min={0}
              max={100}
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              className="w-36 accent-neutral-900"
            />
            <span className="w-14 tabular-nums text-neutral-400">
              {speed === 0 ? "off" : `${speed}%`}
            </span>
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-neutral-600">
            <input
              type="checkbox"
              checked={showCard}
              onChange={(e) => setShowCard(e.target.checked)}
              className="accent-neutral-900"
            />
            Show card
          </label>
          <span className="ml-auto text-[11px] text-neutral-400">
            {style.name} · {palette.name}
          </span>
        </div>

        {/* Canvas */}
        <div className="flex flex-1 items-start justify-center overflow-auto p-8 lg:items-center">
          <div
            className="relative shrink-0 overflow-hidden rounded-xl shadow-[0_20px_50px_-15px_rgba(0,0,0,0.25)] ring-1 ring-black/5"
            style={{ width, height }}
          >
            <GradientBackground
              styleId={styleId}
              palette={palette}
              maxDimension={Math.max(width, height)}
              speed={speed}
            />
            {showCard && (
              <div className="absolute inset-0 flex items-center justify-center">
                <GreetingCard />
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
