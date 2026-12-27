"use client";

import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { RECIPIENT } from "@/data/experience";
import { STORY_PHOTOS } from "@/data/photos";
import { FloatingAtmosphere } from "@/components/effects/FloatingAtmosphere";
import { ParticleLayer } from "@/components/effects/ParticleLayer";
import { SceneFrame } from "@/components/experience/SceneFrame";
import { PrimaryButton } from "@/components/ui/PrimaryButton";

interface StorySceneProps {
  onContinue: () => void;
}

export function StoryScene({ onContinue }: StorySceneProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [failedIds, setFailedIds] = useState<Set<string>>(() => new Set());

  const total = STORY_PHOTOS.length;
  const current = STORY_PHOTOS[activeIndex];

  const goNextPhoto = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrevPhoto = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goNextPhoto();
      if (e.key === "ArrowLeft") goPrevPhoto();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [goNextPhoto, goPrevPhoto]);

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -50) goNextPhoto();
    else if (info.offset.x > 50) goPrevPhoto();
  };

  const markFailed = (id: string) => {
    setFailedIds((prev) => new Set(prev).add(id));
  };

  return (
    <SceneFrame
      ariaLabel="Our Little Story"
      background="radial-gradient(ellipse 90% 75% at 50% 25%, #fff9f2 0%, #f9e8f1 55%, #f0d7e5 100%)"
    >
      <ParticleLayer tone="light" showBokeh />
      <FloatingAtmosphere tone="light" showCorners />

      {/* Top headline & confirmed relationship context */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mt-14 flex flex-col items-center text-center sm:mt-16"
      >
        <p className="text-[11px] font-medium tracking-[0.22em] text-[#9c7234] uppercase">
          Cerita kecil kita
        </p>
        <h1 className="font-display mt-1 text-[clamp(2rem,8vw,3.1rem)] leading-[1.06] font-semibold text-[#4b1e32]">
          Our little <span className="italic font-medium text-[#d14786]">story</span>
        </h1>
        <p className="mt-1.5 max-w-xs text-[13px] leading-snug text-[#6a4c5b] sm:max-w-md sm:text-[14px]">
          {RECIPIENT.storyMeta}
        </p>
      </motion.div>

      {/* Tactile fanned photo deck */}
      <div className="relative z-10 flex w-full max-w-md flex-1 flex-col items-center justify-center gap-3 py-2">
        <div className="relative flex h-[45svh] max-h-[400px] min-h-[260px] w-full items-center justify-center">
          {/* Backing tilted polaroids with subtle breathing motion */}
          <motion.div
            aria-hidden="true"
            animate={{ rotate: [-7, -5.5, -7] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute h-[84%] w-[68%] rounded-[20px] border border-[#e8c98f]/50 bg-[#fff9f2]/88 shadow-[0_14px_30px_rgba(100,40,63,0.12)]"
          />
          <motion.div
            aria-hidden="true"
            animate={{ rotate: [6, 4.5, 6] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute h-[84%] w-[68%] rounded-[20px] border border-[#f5c7d9]/80 bg-[#fce7f0]/92 shadow-[0_14px_30px_rgba(100,40,63,0.14)]"
          />

          <AnimatePresence mode="wait" custom={direction}>
            <motion.figure
              key={current.id}
              custom={direction}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.28}
              whileDrag={{ rotate: direction * 3, scale: 0.98 }}
              onDragEnd={handleDragEnd}
              initial={{
                opacity: 0,
                x: direction * 90,
                rotate: direction * 7,
                scale: 0.9,
              }}
              animate={{ opacity: 1, x: 0, rotate: 0, scale: 1 }}
              exit={{
                opacity: 0,
                x: direction * -90,
                rotate: direction * -7,
                scale: 0.9,
              }}
              transition={{ type: "spring", stiffness: 210, damping: 24 }}
              className={`relative flex w-auto max-w-[86vw] cursor-grab flex-col items-center justify-center rounded-[20px] border border-[#e8c98f]/55 bg-[#fff9f2] p-2.5 shadow-[0_26px_58px_rgba(100,40,63,0.24)] active:cursor-grabbing sm:max-w-[360px] sm:p-3 ${
                current.orientation === "landscape" ? "h-auto" : "h-full"
              }`}
            >
              <div
                className={`sheen-sweep relative overflow-hidden rounded-[13px] bg-[#fce7f0]/55 ${
                  current.orientation === "landscape"
                    ? "aspect-[4/3] w-[76vw] max-w-[324px] sm:w-[330px]"
                    : "aspect-[3/4] h-full max-h-[340px] w-auto"
                }`}
              >
                {!failedIds.has(current.id) ? (
                  <Image
                    src={current.src}
                    alt={current.alt}
                    fill
                    sizes="(max-width: 640px) 82vw, 340px"
                    priority={activeIndex < 4}
                    draggable={false}
                    style={{ objectPosition: current.objectPosition ?? "50% 35%" }}
                    className="ken-burns select-none object-cover"
                    onError={() => markFailed(current.id)}
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center px-4 text-center text-sm text-[#6a4c5b]">
                    Foto belum tersedia
                  </div>
                )}
              </div>

              {current.caption && (
                <figcaption className="mt-2 px-1 text-center text-[13px] italic text-[#5c3e4d]">
                  {current.caption}
                </figcaption>
              )}
            </motion.figure>
          </AnimatePresence>
        </div>

        {/* Thumb-friendly photo navigation + clear progress */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={goPrevPhoto}
            aria-label="Foto sebelumnya"
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#c95788]/25 bg-[#fff9f2]/92 text-[#64283f] shadow-sm transition-all hover:bg-white active:scale-90"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="flex flex-col items-center gap-1.5">
            <span className="text-[13px] font-medium tracking-[0.14em] text-[#4b1e32] tabular-nums">
              {activeIndex + 1} / {total}
            </span>
            <div className="flex items-center gap-1" aria-hidden="true">
              {STORY_PHOTOS.map((p, idx) => (
                <span
                  key={p.id}
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeIndex ? "w-4 bg-[#d14786]" : "w-1.5 bg-[#c95788]/25"
                  }`}
                />
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={goNextPhoto}
            aria-label="Foto selanjutnya"
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#c95788]/25 bg-[#fff9f2]/92 text-[#64283f] shadow-sm transition-all hover:bg-white active:scale-90"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
        <p className="text-[11px] tracking-[0.06em] text-[#6a4c5b]/75">
          Geser foto atau tekan panah kiri/kanan
        </p>
      </div>

      {/* Bottom CTA */}
      <div className="relative z-10 pb-2">
        <PrimaryButton variant="rose" onClick={onContinue} className="px-9">
          Betapa aku mengagumimu
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </PrimaryButton>
      </div>
    </SceneFrame>
  );
}
