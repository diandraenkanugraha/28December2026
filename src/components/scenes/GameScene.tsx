"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Heart, Sparkles } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { FloatingAtmosphere } from "@/components/effects/FloatingAtmosphere";
import { ParticleLayer } from "@/components/effects/ParticleLayer";
import { SceneFrame } from "@/components/experience/SceneFrame";
import { PrimaryButton } from "@/components/ui/PrimaryButton";

interface GameSceneProps {
  onContinue: () => void;
}

interface FallingHeart {
  id: number;
  left: number; // percentage 12..88
  duration: number; // seconds
  scale: number;
  tint: "pink" | "rose" | "gold";
}

interface FloatingWord {
  id: number;
  text: string;
  x: number; // percentage
  y: number; // px from arena top
}

const TARGET_HEARTS = 10;

const SWEET_WORDS = [
  "Kangen",
  "Sayang",
  "Rumah",
  "Lucu",
  "Favoritku",
  "Cantik",
  "Hebat",
  "Tulus",
  "Bahagia",
  "Cintaku",
];

const HEART_COLORS: Record<FallingHeart["tint"], string> = {
  pink: "#ff74b5",
  rose: "#e84a8e",
  gold: "#f4d18e",
};

export function GameScene({ onContinue }: GameSceneProps) {
  const [caught, setCaught] = useState(0);
  const [hearts, setHearts] = useState<FallingHeart[]>([]);
  const [pops, setPops] = useState<FloatingWord[]>([]);
  const nextIdRef = useRef(1);
  const wordIdxRef = useRef(0);
  const arenaRef = useRef<HTMLDivElement | null>(null);
  const isComplete = caught >= TARGET_HEARTS;

  // Spawn falling hearts smoothly while game is active
  useEffect(() => {
    if (isComplete) {
      setHearts([]);
      return;
    }

    const spawn = () => {
      const id = nextIdRef.current++;
      const tints: FallingHeart["tint"][] = ["pink", "rose", "gold"];
      const heart: FallingHeart = {
        id,
        left: 12 + Math.random() * 76,
        duration: 4.4 + Math.random() * 1.8,
        scale: 0.92 + Math.random() * 0.28,
        tint: tints[id % tints.length],
      };
      setHearts((prev) => [...prev.slice(-6), heart]);
    };

    spawn();
    const interval = window.setInterval(spawn, 820);
    return () => window.clearInterval(interval);
  }, [isComplete]);

  const removeHeart = useCallback((id: number) => {
    setHearts((prev) => prev.filter((h) => h.id !== id));
  }, []);

  const catchHeart = useCallback(
    (heart: FallingHeart, clientY: number) => {
      if (isComplete) return;
      removeHeart(heart.id);

      const arenaRect = arenaRef.current?.getBoundingClientRect();
      const relY = arenaRect
        ? Math.max(24, Math.min(arenaRect.height - 40, clientY - arenaRect.top))
        : 180;

      const word = SWEET_WORDS[wordIdxRef.current % SWEET_WORDS.length];
      wordIdxRef.current += 1;
      const popId = nextIdRef.current++;
      setPops((prev) => [
        ...prev.slice(-4),
        { id: popId, text: word, x: heart.left, y: relY },
      ]);
      window.setTimeout(() => {
        setPops((prev) => prev.filter((p) => p.id !== popId));
      }, 950);

      setCaught((prev) => Math.min(TARGET_HEARTS, prev + 1));
    },
    [isComplete, removeHeart]
  );

  const progressPct = Math.min(100, (caught / TARGET_HEARTS) * 100);

  return (
    <SceneFrame
      ariaLabel="Tangkap Hati Untukmu"
      background="radial-gradient(ellipse 92% 72% at 50% 42%, #742549 0%, #3d1227 55%, #19060f 100%)"
    >
      <ParticleLayer tone="dark" showBokeh />
      <FloatingAtmosphere tone="dark" showCorners />

      {/* Header & progress meter */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65 }}
        className="relative z-10 mt-14 flex w-full max-w-xs flex-col items-center text-center sm:mt-16"
      >
        <p className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.22em] text-[#f6e4bc] uppercase">
          <Sparkles className="h-3 w-3 text-[#ff8ac2]" aria-hidden="true" />
          Mini Game · Dari jauh untukmu
        </p>
        <h1 className="font-display mt-1 text-[clamp(2rem,8vw,3rem)] leading-[1.06] font-semibold text-[#fff9f2]">
          Tangkap <span className="italic font-medium text-[#ff9ec8]">10 hati</span>
        </h1>

        {/* Sleek heart progress bar */}
        <div className="mt-2.5 flex w-full items-center gap-2.5">
          <div className="h-2 flex-1 overflow-hidden rounded-full border border-[#ff9ec8]/25 bg-[#230713]/70">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#ff74b5] via-[#ff9ec8] to-[#f4d18e]"
              animate={{ width: `${progressPct}%` }}
              transition={{ type: "spring", stiffness: 200, damping: 24 }}
            />
          </div>
          <motion.span
            key={caught}
            initial={{ scale: 1.3 }}
            animate={{ scale: 1 }}
            className="min-w-[44px] text-right text-[13px] font-semibold text-[#fff1d4] tabular-nums"
          >
            {caught} / {TARGET_HEARTS}
          </motion.span>
        </div>
      </motion.div>

      {/* Interactive falling-heart arena */}
      <div
        ref={arenaRef}
        className="relative z-10 my-2 w-full max-w-md flex-1 overflow-hidden"
      >
        <AnimatePresence>
          {!isComplete &&
            hearts.map((heart) => (
              <motion.button
                key={heart.id}
                type="button"
                aria-label="Tangkap hati"
                initial={{ y: -64, opacity: 0, scale: heart.scale }}
                animate={{
                  y: (arenaRef.current?.clientHeight ?? 480) + 40,
                  opacity: [0, 1, 1, 0.2],
                  x: [0, heart.id % 2 === 0 ? 16 : -16, 0],
                }}
                exit={{ scale: 1.6, opacity: 0, transition: { duration: 0.16 } }}
                transition={{ duration: heart.duration, ease: "linear" }}
                onAnimationComplete={() => removeHeart(heart.id)}
                onPointerDown={(e) => catchHeart(heart, e.clientY)}
                style={{ left: `${heart.left}%` }}
                className="absolute top-0 flex h-14 w-14 -translate-x-1/2 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-[#f6e4bc]"
              >
                <Heart
                  className="h-10 w-10 fill-current drop-shadow-[0_0_16px_rgba(255,116,181,0.75)] transition-transform active:scale-75"
                  style={{ color: HEART_COLORS[heart.tint] }}
                />
              </motion.button>
            ))}
        </AnimatePresence>

        {/* Rising sweet word popups */}
        <AnimatePresence>
          {pops.map((pop) => (
            <motion.span
              key={pop.id}
              initial={{ opacity: 0, y: pop.y, scale: 0.7 }}
              animate={{ opacity: [0, 1, 0], y: pop.y - 54, scale: [0.7, 1.15, 1] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              style={{ left: `${pop.x}%` }}
              className="pointer-events-none absolute -translate-x-1/2 font-display text-2xl italic font-semibold whitespace-nowrap text-[#fff1d4] drop-shadow-[0_2px_12px_rgba(255,112,178,0.8)]"
            >
              {pop.text}
            </motion.span>
          ))}
        </AnimatePresence>

        {/* Victory romantic reward card */}
        <AnimatePresence>
          {isComplete && (
            <motion.div
              initial={{ opacity: 0, scale: 0.86, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 170, damping: 18 }}
              className="absolute inset-0 flex items-center justify-center px-3"
            >
              <div className="w-full max-w-xs rounded-[24px] border border-[#f6e4bc]/50 bg-[#2a0918]/82 px-6 py-7 text-center shadow-[0_24px_60px_rgba(12,2,8,0.65)] backdrop-blur-md">
                <motion.div
                  animate={{ scale: [1, 1.12, 1] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                  className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full border border-[#f6e4bc]/60 bg-gradient-to-br from-[#ff74b5] to-[#b52c68] text-[#fff9f2] shadow-[0_0_24px_rgba(255,116,181,0.55)]"
                >
                  <Heart className="h-7 w-7 fill-current" aria-hidden="true" />
                </motion.div>
                <p className="text-[11px] font-medium tracking-[0.2em] text-[#f6e4bc] uppercase">
                  10 / 10 tertangkap
                </p>
                <h2 className="font-display mt-1 text-[28px] leading-tight font-semibold text-[#fff9f2]">
                  Berhasil, <span className="italic text-[#ff9ec8]">my love!</span>
                </h2>
                <p className="mt-2 text-[14px] leading-relaxed text-[#ffdce9]/92">
                  Semua cinta dan kangen yang aku kirim dari jauh, akhirnya sampai
                  semua ke kamu 🤍
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Quiet start hint before first catch */}
        {caught === 0 && (
          <p className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-[13px] tracking-[0.04em] text-[#ffdce9]/70">
            Tap hati yang berjatuhan buat kumpulin semuanya
          </p>
        )}
      </div>

      {/* Bottom CTA */}
      <div className="relative z-10 flex flex-col items-center gap-2 pb-2">
        {isComplete ? (
          <PrimaryButton variant="gold" onClick={onContinue} className="px-9">
            Buka surat dariku
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </PrimaryButton>
        ) : (
          <button
            type="button"
            onClick={onContinue}
            className="min-h-[40px] cursor-pointer rounded-full px-4 text-[12px] font-medium tracking-[0.05em] text-[#ffd3e6]/75 underline-offset-4 transition-colors hover:text-[#fff9f2] hover:underline"
          >
            Lewati langsung ke surat →
          </button>
        )}
      </div>
    </SceneFrame>
  );
}
