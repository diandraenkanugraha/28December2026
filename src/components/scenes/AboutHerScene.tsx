"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Heart } from "lucide-react";
import Image from "next/image";
import { useCallback, useState } from "react";
import { ADMIRE_ITEMS } from "@/data/experience";
import { FloatingAtmosphere } from "@/components/effects/FloatingAtmosphere";
import { ParticleLayer } from "@/components/effects/ParticleLayer";
import { PetalLayer } from "@/components/effects/PetalLayer";
import { SceneFrame } from "@/components/experience/SceneFrame";
import { PrimaryButton } from "@/components/ui/PrimaryButton";

interface AboutHerSceneProps {
  onContinue: () => void;
}

const HEART_BURST = [
  { x: -58, y: -64, scale: 0.9, delay: 0 },
  { x: -24, y: -88, scale: 1.15, delay: 0.04 },
  { x: 26, y: -84, scale: 1.0, delay: 0.02 },
  { x: 60, y: -58, scale: 0.85, delay: 0.05 },
];

export function AboutHerScene({ onContinue }: AboutHerSceneProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [burstKey, setBurstKey] = useState(0);
  const total = ADMIRE_ITEMS.length;
  const current = ADMIRE_ITEMS[activeIndex];

  const selectIndex = useCallback((idx: number) => {
    setActiveIndex(idx);
    setBurstKey((k) => k + 1);
  }, []);

  const goNext = useCallback(() => {
    selectIndex((activeIndex + 1) % total);
  }, [activeIndex, total, selectIndex]);

  const goPrev = useCallback(() => {
    selectIndex((activeIndex - 1 + total) % total);
  }, [activeIndex, total, selectIndex]);

  return (
    <SceneFrame
      ariaLabel="How I Admire You"
      background="radial-gradient(ellipse 92% 72% at 32% 18%, #fff9f2 0%, #fae4f0 48%, #e9dcf4 100%)"
    >
      <ParticleLayer tone="light" showBokeh />
      <PetalLayer tone="light" count={7} />
      <FloatingAtmosphere tone="light" showCorners />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mt-14 flex flex-col items-center text-center sm:mt-16"
      >
        <p className="text-[11px] font-medium tracking-[0.22em] text-[#9c7234] uppercase">
          How I admire you
        </p>
        <h1 className="font-display mt-1 text-[clamp(1.85rem,7.2vw,3rem)] leading-[1.06] font-semibold text-[#4b1e32]">
          Kenapa aku selalu{" "}
          <span className="italic font-medium text-[#d14786]">
            jatuh cinta lagi
          </span>
        </h1>
      </motion.div>

      {/* Main My Girl Showcase */}
      <div className="relative z-10 my-auto flex w-full max-w-md flex-col items-center gap-3 py-1">
        {/* Hero photo with heart burst on switch */}
        <div className="relative flex w-full items-center justify-center">
          {/* Bursting little hearts every time she taps another photo */}
          <div
            key={burstKey}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
          >
            {burstKey > 0 &&
              HEART_BURST.map((h, i) => (
                <motion.span
                  key={i}
                  initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
                  animate={{
                    x: h.x,
                    y: h.y,
                    scale: [0, h.scale, 0],
                    opacity: [0, 0.95, 0],
                  }}
                  transition={{
                    duration: 0.85,
                    delay: h.delay,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute text-[#ff5ea8]"
                >
                  <Heart className="h-4 w-4 fill-current" />
                </motion.span>
              ))}
          </div>

          <button
            type="button"
            onClick={goPrev}
            aria-label="Foto sebelumnya"
            className="absolute left-0 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#c95788]/25 bg-[#fff9f2]/88 text-[#64283f] shadow-sm backdrop-blur-sm transition-transform hover:bg-white active:scale-90 sm:left-2"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: 0.9, rotateY: -12 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              exit={{ opacity: 0, scale: 0.92, rotateY: 12 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className={`relative rounded-[22px] border border-[#e8c98f]/60 bg-[#fff9f2] p-2 shadow-[0_22px_50px_rgba(159,57,100,0.22)] ${
                current.orientation === "landscape"
                  ? "w-[228px] sm:w-[270px]"
                  : "w-[174px] sm:w-[202px]"
              }`}
            >
              <div
                className={`sheen-sweep relative w-full overflow-hidden rounded-[15px] bg-[#fce7f0]/50 ${
                  current.orientation === "landscape"
                    ? "aspect-[4/3]"
                    : "aspect-[3/4]"
                }`}
              >
                <Image
                  src={current.src}
                  alt={current.alt}
                  fill
                  sizes="(max-width: 640px) 228px, 270px"
                  style={{ objectPosition: current.objectPosition }}
                  className="ken-burns object-cover"
                />
              </div>
            </motion.div>
          </AnimatePresence>

          <button
            type="button"
            onClick={goNext}
            aria-label="Foto selanjutnya"
            className="absolute right-0 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#c95788]/25 bg-[#fff9f2]/88 text-[#64283f] shadow-sm backdrop-blur-sm transition-transform hover:bg-white active:scale-90 sm:right-2"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Heartfelt admiration card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="w-full rounded-[20px] border border-[#e8c98f]/50 bg-[#fff9f2]/86 px-4 py-3 text-center shadow-[0_12px_30px_rgba(100,40,63,0.1)] backdrop-blur-md sm:px-5 sm:py-3.5"
          >
            <h2 className="font-display text-[21px] leading-tight font-semibold text-[#d14786] sm:text-[23px]">
              {current.title}
            </h2>
            <p className="mt-1 text-[13px] leading-relaxed text-[#4b2d3c] sm:text-[14px]">
              {current.message}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Circular My Girl thumbnail strip */}
        <div
          className="flex items-center justify-center gap-2 pt-0.5"
          role="tablist"
          aria-label="Pilih foto Arini"
        >
          {ADMIRE_ITEMS.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`${idx + 1}: ${item.title}`}
                onClick={() => selectIndex(idx)}
                className={`relative h-10 w-10 cursor-pointer overflow-hidden rounded-full border-2 transition-all duration-300 sm:h-11 sm:w-11 ${
                  active
                    ? "scale-110 border-[#d14786] shadow-[0_0_16px_rgba(255,112,178,0.5)]"
                    : "border-[#fff9f2]/80 opacity-65 hover:opacity-100"
                }`}
              >
                <Image
                  src={item.src}
                  alt=""
                  fill
                  sizes="44px"
                  className="object-cover object-[50%_25%]"
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="relative z-10 pb-2">
        <PrimaryButton variant="rose" onClick={onContinue} className="px-9">
          Main game kecil dulu
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </PrimaryButton>
      </div>
    </SceneFrame>
  );
}
