"use client";

import type { CSSProperties } from "react";

interface ParticleLayerProps {
  tone?: "dark" | "light";
  showBokeh?: boolean;
}

const SPARKS = [
  { left: 12, top: 18, size: 3, duration: 5.5, delay: -1, dx: 8, dy: -22 },
  { left: 24, top: 68, size: 2.5, duration: 6.5, delay: -3, dx: -10, dy: -18 },
  { left: 37, top: 32, size: 4, duration: 7.2, delay: -2, dx: 12, dy: -28 },
  { left: 48, top: 76, size: 2.5, duration: 5.8, delay: -4, dx: -8, dy: -24 },
  { left: 62, top: 22, size: 3.5, duration: 6.8, delay: -1.5, dx: 9, dy: -20 },
  { left: 74, top: 58, size: 3, duration: 6.1, delay: -5, dx: -12, dy: -26 },
  { left: 86, top: 28, size: 2.5, duration: 5.2, delay: -2.4, dx: 6, dy: -18 },
  { left: 18, top: 44, size: 2, duration: 7.8, delay: -3.8, dx: 10, dy: -16 },
  { left: 81, top: 74, size: 3.5, duration: 6.9, delay: -0.6, dx: -9, dy: -22 },
  { left: 53, top: 14, size: 2.5, duration: 7.4, delay: -4.2, dx: -6, dy: -14 },
];

const BOKEH = [
  { left: "10%", top: "14%", size: "15rem", colorDark: "rgba(231,139,181,0.18)", colorLight: "rgba(245,199,217,0.45)" },
  { left: "78%", top: "20%", size: "13rem", colorDark: "rgba(232,201,143,0.15)", colorLight: "rgba(232,201,143,0.28)" },
  { left: "64%", top: "74%", size: "17rem", colorDark: "rgba(201,87,136,0.16)", colorLight: "rgba(217,200,234,0.34)" },
  { left: "18%", top: "78%", size: "12rem", colorDark: "rgba(217,200,234,0.1)", colorLight: "rgba(255,244,248,0.6)" },
];

export function ParticleLayer({
  tone = "dark",
  showBokeh = true,
}: ParticleLayerProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {showBokeh &&
        BOKEH.map((orb, idx) => (
          <div
            key={idx}
            className="halo-pulse absolute -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
            style={{
              left: orb.left,
              top: orb.top,
              width: orb.size,
              height: orb.size,
              backgroundColor: tone === "dark" ? orb.colorDark : orb.colorLight,
              animationDelay: `${idx * -1.4}s`,
            }}
          />
        ))}

      {SPARKS.map((s, idx) => {
        const style = {
          left: `${s.left}%`,
          top: `${s.top}%`,
          width: `${s.size}px`,
          height: `${s.size}px`,
          backgroundColor:
            tone === "dark" ? "rgba(246, 228, 188, 0.9)" : "rgba(201, 155, 85, 0.55)",
          boxShadow:
            tone === "dark"
              ? "0 0 10px rgba(232, 201, 143, 0.85)"
              : "0 0 8px rgba(231, 139, 181, 0.5)",
          ["--dust-duration" as string]: `${s.duration}s`,
          ["--dust-delay" as string]: `${s.delay}s`,
          ["--dust-dx" as string]: `${s.dx}px`,
          ["--dust-dy" as string]: `${s.dy}px`,
        } as CSSProperties;

        return (
          <span
            key={idx}
            className="dust-node absolute rounded-full"
            style={style}
          />
        );
      })}
    </div>
  );
}
