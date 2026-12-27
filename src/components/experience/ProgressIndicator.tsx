"use client";

import { ChevronLeft } from "lucide-react";
import { SCENES, type SceneId } from "@/data/experience";

interface ProgressIndicatorProps {
  currentScene: SceneId;
  onBack: () => void;
  onJump: (scene: SceneId) => void;
}

export function ProgressIndicator({
  currentScene,
  onBack,
  onJump,
}: ProgressIndicatorProps) {
  const index = SCENES.findIndex((s) => s.id === currentScene);
  const isDark = SCENES[index]?.theme === "dark";

  return (
    <header className="safe-top safe-x pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center justify-between">
      {/* Subtle Back control */}
      <div className="pointer-events-auto flex w-14 items-center">
        {index > 0 ? (
          <button
            type="button"
            onClick={onBack}
            aria-label="Go to previous scene"
            className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border transition-colors ${
              isDark
                ? "border-[#f5c7d9]/25 bg-[#3d1828]/45 text-[#fff4f8] backdrop-blur-md hover:bg-[#5c233b]/70"
                : "border-[#c95788]/20 bg-[#fff9f2]/75 text-[#64283f] backdrop-blur-md hover:bg-white"
            }`}
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        ) : (
          <span className="h-11 w-11" aria-hidden="true" />
        )}
      </div>

      {/* Minimal jewelry-like progress segments */}
      <nav
        aria-label="Experience progress"
        className={`pointer-events-auto flex items-center gap-1.5 rounded-full border px-3 py-2 backdrop-blur-md ${
          isDark
            ? "border-[#f5c7d9]/20 bg-[#2b101b]/45"
            : "border-[#c95788]/15 bg-[#fff9f2]/75 shadow-[0_6px_18px_rgba(100,40,63,0.06)]"
        }`}
      >
        {SCENES.map((scene, i) => {
          const active = i === index;
          const visited = i < index;
          return (
            <button
              key={scene.id}
              type="button"
              onClick={() => onJump(scene.id)}
              aria-label={`Scene ${i + 1}: ${scene.label}`}
              aria-current={active ? "step" : undefined}
              className="flex h-5 cursor-pointer items-center px-0.5"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-300 ${
                  active
                    ? isDark
                      ? "w-6 bg-[#e8c98f]"
                      : "w-6 bg-[#c95788]"
                    : visited
                      ? isDark
                        ? "w-2 bg-[#f5c7d9]/70"
                        : "w-2 bg-[#e78bb5]/80"
                      : isDark
                        ? "w-1.5 bg-[#f5c7d9]/28"
                        : "w-1.5 bg-[#c95788]/22"
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* Textual numeric indicator (never color alone) */}
      <div
        className={`w-14 text-right text-[12px] font-medium tracking-[0.14em] tabular-nums ${
          isDark ? "text-[#f5c7d9]/80" : "text-[#6a4c5b]"
        }`}
      >
        0{index + 1} / 0{SCENES.length}
      </div>
    </header>
  );
}
