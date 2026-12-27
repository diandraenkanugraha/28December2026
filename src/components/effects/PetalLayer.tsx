"use client";

import type { CSSProperties } from "react";

interface PetalLayerProps {
  tone?: "dark" | "light";
  count?: number;
}

// Deterministic specs so SSR and client hydration always match cleanly.
const PETALS = [
  { left: 6, size: 18, duration: 15, delay: -2, sway: 32, opacity: 0.58, shade: 0 },
  { left: 16, size: 14, duration: 18, delay: -9, sway: -28, opacity: 0.45, shade: 1 },
  { left: 26, size: 20, duration: 14, delay: -4, sway: 38, opacity: 0.52, shade: 2 },
  { left: 38, size: 13, duration: 19, delay: -11, sway: -24, opacity: 0.4, shade: 1 },
  { left: 49, size: 16, duration: 16, delay: -6, sway: 30, opacity: 0.48, shade: 0 },
  { left: 61, size: 19, duration: 13.5, delay: -1, sway: -34, opacity: 0.55, shade: 2 },
  { left: 72, size: 15, duration: 17.5, delay: -8, sway: 26, opacity: 0.42, shade: 0 },
  { left: 82, size: 21, duration: 15.5, delay: -12, sway: -30, opacity: 0.5, shade: 1 },
  { left: 91, size: 14, duration: 16.5, delay: -5, sway: -20, opacity: 0.44, shade: 2 },
  { left: 33, size: 17, duration: 20, delay: -14, sway: 36, opacity: 0.36, shade: 0 },
  { left: 56, size: 12, duration: 14.5, delay: -7, sway: -26, opacity: 0.42, shade: 1 },
  { left: 77, size: 16, duration: 18.5, delay: -3, sway: 28, opacity: 0.38, shade: 2 },
];

const DARK_SHADES = ["#f5c7d9", "#e78bb5", "#d98ca8"];
const LIGHT_SHADES = ["#f5b6cf", "#e78bb5", "#f9d6e4"];

export function PetalLayer({ tone = "light", count = 9 }: PetalLayerProps) {
  const shades = tone === "dark" ? DARK_SHADES : LIGHT_SHADES;
  const visiblePetals = PETALS.slice(0, Math.min(count, PETALS.length));

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {visiblePetals.map((petal, idx) => {
        const style = {
          left: `${petal.left}%`,
          top: "-6%",
          width: `${petal.size}px`,
          height: `${petal.size * 1.2}px`,
          ["--petal-duration" as string]: `${petal.duration}s`,
          ["--petal-delay" as string]: `${petal.delay}s`,
          ["--petal-sway" as string]: `${petal.sway}px`,
          ["--petal-opacity" as string]: String(
            tone === "dark" ? petal.opacity * 0.85 : petal.opacity
          ),
        } as CSSProperties;

        return (
          <div key={idx} className="petal-node absolute" style={style}>
            <svg
              viewBox="0 0 24 28"
              fill="none"
              className="h-full w-full drop-shadow-[0_4px_10px_rgba(159,57,100,0.18)]"
            >
              <path
                d="M12 1C6.5 4.5 2 11 2.5 17.5C3 23 7.5 26.5 12 27C16.5 26.5 21 23 21.5 17.5C22 11 17.5 4.5 12 1Z"
                fill={shades[petal.shade]}
              />
              <path
                d="M12 3C9 8 8 15 10.5 24"
                stroke="rgba(255,249,242,0.45)"
                strokeWidth="0.8"
                strokeLinecap="round"
              />
            </svg>
          </div>
        );
      })}
    </div>
  );
}
