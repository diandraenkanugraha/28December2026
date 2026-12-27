"use client";

import { useEffect, useRef } from "react";

const PHRASE = "HAPPYBIRTHDAYARINN•";

/**
 * High-performance cascading pink typographic matrix rain ("HAPPY BIRTHDAY ARINN").
 * Uses a fast two-pass layered fill instead of expensive canvas shadowBlur so it
 * stays razor-sharp and silky 60fps on iPhone Safari and mid-range Android phones.
 */
export function MatrixRainBg() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    // shortcut: keep gentle falling rain even on OS reduced-motion so Windows battery/visual-effect defaults do not freeze the gift hero.
    const speedFactor = prefersReduced ? 0.65 : 1;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let fontSize = 14;
    let columns = 0;
    let drops: number[] = [];
    let speeds: number[] = [];
    let offsets: number[] = [];
    let lastTime = 0;

    const paintBaseGrid = () => {
      ctx.fillStyle = "#16040b";
      ctx.fillRect(0, 0, width, height);
      ctx.font = `700 ${fontSize}px ui-monospace, SFMono-Regular, Menlo, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const colWidth = fontSize * 1.15;
      const rows = Math.ceil(height / fontSize);
      for (let c = 0; c < columns; c++) {
        for (let r = 0; r < rows; r++) {
          const ch = PHRASE[(r + offsets[c]) % PHRASE.length];
          const alpha = 0.08 + ((c * 17 + r * 9) % 10) * 0.028;
          ctx.fillStyle = `rgba(255, 96, 170, ${alpha})`;
          ctx.fillText(ch, c * colWidth + colWidth / 2, r * fontSize + fontSize / 2);
        }
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      fontSize = width < 480 ? 13 : 16;
      const colWidth = fontSize * 1.15;
      columns = Math.ceil(width / colWidth) + 1;
      drops = Array.from({ length: columns }, (_, i) =>
        ((i * 7) % Math.max(10, Math.ceil(height / fontSize))) - 6
      );
      speeds = Array.from(
        { length: columns },
        (_, i) => 0.14 + ((i * 37) % 100) / 540
      );
      offsets = Array.from(
        { length: columns },
        (_, i) => (i * 5) % PHRASE.length
      );
      paintBaseGrid();
    };

    resize();

    const draw = (time: number) => {
      if (document.hidden) {
        rafId = requestAnimationFrame(draw);
        return;
      }
      if (time - lastTime < 34) {
        rafId = requestAnimationFrame(draw);
        return;
      }
      lastTime = time;

      // Slightly brighter glowing trail heads so motion reads immediately on every screen
      ctx.fillStyle = "rgba(18, 3, 9, 0.08)";
      ctx.fillRect(0, 0, width, height);

      const colWidth = fontSize * 1.15;
      const rows = Math.ceil(height / fontSize);
      ctx.font = `700 ${fontSize}px ui-monospace, SFMono-Regular, Menlo, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      for (let i = 0; i < columns; i++) {
        const yIdx = Math.floor(drops[i]);
        const x = i * colWidth + colWidth / 2;
        const y = yIdx * fontSize;
        const char = PHRASE[(Math.abs(yIdx) + offsets[i]) % PHRASE.length];

        if (y > -fontSize && y < height + fontSize) {
          // Fast zero-blur glow halo dot behind bright lead glyph
          ctx.fillStyle = "rgba(255, 86, 162, 0.22)";
          ctx.beginPath();
          ctx.arc(x, y, fontSize * 0.72, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "#ffe6f1";
          ctx.fillText(char, x, y);

          const prevChar =
            PHRASE[(Math.abs(yIdx - 1) + offsets[i]) % PHRASE.length];
          ctx.fillStyle = "rgba(255, 92, 168, 0.9)";
          ctx.fillText(prevChar, x, y - fontSize);
        }

        const secondIdx = (yIdx + Math.floor(rows * 0.52)) % (rows + 8);
        const y2 = secondIdx * fontSize;
        if (i % 2 === 0 && y2 > -fontSize && y2 < height + fontSize) {
          const ch2 = PHRASE[(Math.abs(secondIdx) + offsets[i]) % PHRASE.length];
          ctx.fillStyle = "#ffbedb";
          ctx.fillText(ch2, x, y2);
        }

        drops[i] += speeds[i] * 3.0 * speedFactor;
        if (y > height + fontSize * 4 && Math.random() > 0.88) {
          drops[i] = -Math.floor(Math.random() * 8);
        }
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
