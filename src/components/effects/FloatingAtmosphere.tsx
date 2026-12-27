"use client";

import type { CSSProperties } from "react";

interface FloatingAtmosphereProps {
  tone?: "dark" | "light";
  showCorners?: boolean;
}

const STARS = [
  { left: "11%", top: "24%", size: 14, delay: 0, dur: 3.4 },
  { left: "86%", top: "28%", size: 11, delay: 0.9, dur: 3.9 },
  { left: "16%", top: "68%", size: 10, delay: 1.5, dur: 3.2 },
  { left: "83%", top: "66%", size: 15, delay: 0.4, dur: 4.1 },
  { left: "50%", top: "14%", size: 9, delay: 1.1, dur: 3.6 },
];

const GLASS_HEARTS = [
  { left: "9%", top: "46%", size: 24, rotate: -14, delay: -1 },
  { left: "88%", top: "44%", size: 20, rotate: 16, delay: -2.4 },
  { left: "22%", top: "82%", size: 18, rotate: 10, delay: -0.6 },
  { left: "78%", top: "80%", size: 22, rotate: -12, delay: -1.8 },
];

/**
 * Lightweight GPU-only romantic atmosphere objects:
 * twinkling 4-point star sparkles, translucent glass hearts,
 * and optional delicate champagne-gold invitation corner filigree.
 */
export function FloatingAtmosphere({
  tone = "light",
  showCorners = true,
}: FloatingAtmosphereProps) {
  const starColor = tone === "dark" ? "#fae8c2" : "#d9a25f";
  const heartStroke = tone === "dark" ? "rgba(255,158,200,0.42)" : "rgba(209,71,134,0.28)";
  const heartFill = tone === "dark" ? "rgba(255,112,178,0.12)" : "rgba(245,199,217,0.34)";
  const cornerColor = tone === "dark" ? "rgba(232,201,143,0.32)" : "rgba(201,155,85,0.34)";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Delicate gold botanical invitation corners */}
      {showCorners && (
        <>
          <svg
            viewBox="0 0 80 80"
            className="absolute left-3 top-[max(3.6rem,env(safe-area-inset-top))] h-12 w-12 opacity-80 sm:left-6 sm:h-16 sm:w-16"
            fill="none"
          >
            <path d="M4 58 C4 22 22 4 58 4" stroke={cornerColor} strokeWidth="1" />
            <path d="M12 44 C12 24 24 12 44 12" stroke={cornerColor} strokeWidth="0.7" strokeDasharray="2 3" />
            <circle cx="58" cy="4" r="2" fill={cornerColor} />
            <circle cx="4" cy="58" r="2" fill={cornerColor} />
          </svg>
          <svg
            viewBox="0 0 80 80"
            className="absolute right-3 bottom-[max(3.6rem,env(safe-area-inset-bottom))] h-12 w-12 rotate-180 opacity-80 sm:right-6 sm:h-16 sm:w-16"
            fill="none"
          >
            <path d="M4 58 C4 22 22 4 58 4" stroke={cornerColor} strokeWidth="1" />
            <path d="M12 44 C12 24 24 12 44 12" stroke={cornerColor} strokeWidth="0.7" strokeDasharray="2 3" />
            <circle cx="58" cy="4" r="2" fill={cornerColor} />
            <circle cx="4" cy="58" r="2" fill={cornerColor} />
          </svg>
        </>
      )}

      {/* Twinkling 4-point star sparkles */}
      {STARS.map((s, i) => {
        const style = {
          left: s.left,
          top: s.top,
          width: `${s.size}px`,
          height: `${s.size}px`,
          ["--dust-duration" as string]: `${s.dur}s`,
          ["--dust-delay" as string]: `${-s.delay}s`,
          ["--dust-dx" as string]: "0px",
          ["--dust-dy" as string]: "-6px",
        } as CSSProperties;

        return (
          <svg
            key={`star-${i}`}
            viewBox="0 0 24 24"
            className="dust-node absolute"
            style={style}
          >
            <path
              d="M12 1 L14.4 9.6 L23 12 L14.4 14.4 L12 23 L9.6 14.4 L1 12 L9.6 9.6 Z"
              fill={starColor}
            />
          </svg>
        );
      })}

      {/* Translucent floating glass heart charms */}
      {GLASS_HEARTS.map((h, i) => (
        <svg
          key={`heart-${i}`}
          viewBox="0 0 32 30"
          className="gentle-bob absolute"
          style={{
            left: h.left,
            top: h.top,
            width: `${h.size}px`,
            height: `${h.size}px`,
            transform: `rotate(${h.rotate}deg)`,
            animationDelay: `${h.delay}s`,
          }}
        >
          <path
            d="M16 27.5 C16 27.5 3 19.2 3 10.2 C3 5.5 6.8 2 11.1 2 C13.5 2 15.1 3.3 16 4.8 C16.9 3.3 18.5 2 20.9 2 C25.2 2 29 5.5 29 10.2 C29 19.2 16 27.5 16 27.5 Z"
            fill={heartFill}
            stroke={heartStroke}
            strokeWidth="1.2"
          />
          <path
            d="M8.5 8.2 C9.5 6.2 11.5 5.4 13.3 5.8"
            stroke="rgba(255,255,255,0.55)"
            strokeWidth="1.2"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      ))}
    </div>
  );
}
