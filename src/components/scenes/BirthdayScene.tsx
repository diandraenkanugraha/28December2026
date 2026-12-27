"use client";

import { motion } from "framer-motion";
import { ArrowRight, Heart, Sparkles } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { RECIPIENT } from "@/data/experience";
import { FloatingAtmosphere } from "@/components/effects/FloatingAtmosphere";
import { ParticleLayer } from "@/components/effects/ParticleLayer";
import { PetalLayer } from "@/components/effects/PetalLayer";
import { SceneFrame } from "@/components/experience/SceneFrame";
import { PrimaryButton } from "@/components/ui/PrimaryButton";

interface BirthdaySceneProps {
  onContinue: () => void;
}

const CONFETTI = [
  { x: -150, y: -150, r: -160, w: 8, h: 14, color: "#ff70b2", delay: 0.04 },
  { x: -112, y: -192, r: 105, w: 9, h: 9, color: "#e8c98f", delay: 0.08 },
  { x: -68, y: -220, r: -75, w: 7, h: 13, color: "#d14786", delay: 0.02 },
  { x: -22, y: -232, r: 130, w: 8, h: 8, color: "#d9c8ea", delay: 0.06 },
  { x: 26, y: -224, r: -120, w: 7, h: 13, color: "#e8c98f", delay: 0.05 },
  { x: 76, y: -206, r: 95, w: 9, h: 9, color: "#f5c7d9", delay: 0.09 },
  { x: 118, y: -165, r: -150, w: 8, h: 12, color: "#c95788", delay: 0.07 },
  { x: 156, y: -110, r: 140, w: 7, h: 11, color: "#ff8ac2", delay: 0.1 },
  { x: -162, y: -52, r: 80, w: 8, h: 8, color: "#f5c7d9", delay: 0.11 },
  { x: 164, y: -44, r: -95, w: 8, h: 13, color: "#e8c98f", delay: 0.12 },
  { x: -130, y: 26, r: -130, w: 7, h: 12, color: "#d9c8ea", delay: 0.14 },
  { x: 132, y: 20, r: 115, w: 8, h: 8, color: "#ff70b2", delay: 0.13 },
  { x: -84, y: -115, r: 190, w: 7, h: 12, color: "#fff1d4", delay: 0.16 },
  { x: 90, y: -108, r: -175, w: 7, h: 12, color: "#fff1d4", delay: 0.15 },
];

export function BirthdayScene({ onContinue }: BirthdaySceneProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <SceneFrame
      ariaLabel="Selamat Ulang Tahun"
      background="radial-gradient(ellipse 95% 75% at 50% 34%, #fffaf5 0%, #fde6f1 46%, #f8cbe0 100%)"
    >
      {/* Spinning festive sunburst rays behind celebration */}
      <div
        aria-hidden="true"
        className="sunburst-spin pointer-events-none fixed left-1/2 top-[34%] h-[150vmax] w-[150vmax] -translate-x-1/2 -translate-y-1/2 opacity-40"
        style={{
          background:
            "repeating-conic-gradient(from 0deg, rgba(255,140,194,0.28) 0deg 10deg, transparent 10deg 26deg)",
          maskImage:
            "radial-gradient(circle, rgba(0,0,0,0.8) 0%, transparent 62%)",
          WebkitMaskImage:
            "radial-gradient(circle, rgba(0,0,0,0.8) 0%, transparent 62%)",
        }}
      />

      <ParticleLayer tone="light" showBokeh />
      <PetalLayer tone="light" count={12} />
      <FloatingAtmosphere tone="light" showCorners />

      {/* Festive multi-wave confetti bursts */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 flex items-center justify-center overflow-hidden"
      >
        {CONFETTI.map((c, idx) => (
          <motion.span
            key={idx}
            initial={{ x: 0, y: 0, opacity: 0, scale: 0, rotate: 0 }}
            animate={{
              x: [0, c.x, c.x * 1.12],
              y: [0, c.y, c.y + 85],
              opacity: [0, 1, 0.25],
              scale: [0, 1.15, 0.85],
              rotate: [0, c.r, c.r + 120],
            }}
            transition={{
              duration: 2.6,
              delay: c.delay,
              repeat: Infinity,
              repeatDelay: 2.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute block rounded-[3px] shadow-sm"
            style={{
              width: `${c.w}px`,
              height: `${c.h}px`,
              backgroundColor: c.color,
            }}
          />
        ))}
      </div>

      {/* Top clearance */}
      <div className="h-12 shrink-0" aria-hidden="true" />

      {/* Center festive showcase */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-4 text-center sm:gap-5">
        {/* Festive ribbon pill */}
        <motion.div
          initial={{ opacity: 0, y: -10, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 rounded-full border border-[#e8c98f]/65 bg-[#fff9f2]/88 px-4 py-1 text-[11px] font-semibold tracking-[0.2em] text-[#b84677] uppercase shadow-[0_6px_18px_rgba(201,87,136,0.16)] backdrop-blur-sm"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#c99b55]" aria-hidden="true" />
          {RECIPIENT.birthdayLabel} · Hari spesialmu
          <Sparkles className="h-3.5 w-3.5 text-[#c99b55]" aria-hidden="true" />
        </motion.div>

        {/* Ornate festive photo frame using mygirl (6) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.84, rotate: -3 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{
            type: "spring",
            stiffness: 150,
            damping: 16,
            delay: 0.14,
          }}
          className="relative"
        >
          {/* Glowing double halo behind photo */}
          <div
            aria-hidden="true"
            className="halo-pulse absolute -inset-3 rounded-[30px] bg-gradient-to-tr from-[#ff70b2]/35 via-[#f6e4bc]/45 to-[#d9c8ea]/40 blur-lg"
          />
          <div className="absolute -inset-2 rounded-[26px] border border-[#c99b55]/55" />

          <div className="sheen-sweep relative aspect-[4/3] w-[262px] overflow-hidden rounded-[22px] border-[4px] border-[#fff9f2] bg-[#f5c7d9]/40 shadow-[0_24px_56px_rgba(159,57,100,0.28)] sm:w-[318px]">
            {!imgError ? (
              <Image
                src="/assets/photos/birthday-hero.jpg"
                alt="Arini tersenyum manis di hari ulang tahunnya"
                fill
                priority
                sizes="(max-width: 640px) 262px, 318px"
                className="ken-burns object-cover object-[50%_28%]"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-b from-[#fce7f0] to-[#f5c7d9] font-display text-5xl italic text-[#9f3964]">
                A
              </div>
            )}
          </div>

          {/* Floating mini heart & gold badge */}
          <motion.span
            aria-hidden="true"
            animate={{ y: [0, -6, 0], rotate: [-8, 6, -8] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-3 -top-3 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#fff9f2] bg-gradient-to-br from-[#ff70b2] to-[#c94782] text-[#fff9f2] shadow-lg"
          >
            <Heart className="h-4 w-4 fill-current" />
          </motion.span>
          <motion.span
            aria-hidden="true"
            animate={{ y: [0, 5, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-2.5 -left-2.5 flex items-center gap-1 rounded-full border border-[#fff9f2] bg-gradient-to-r from-[#faecd0] to-[#d9ad64] px-2.5 py-1 text-[10px] font-bold tracking-[0.12em] text-[#4b1e32] uppercase shadow-md"
          >
            28 Des
          </motion.span>
        </motion.div>

        {/* Kinetic romantic headline */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-1"
        >
          <h1 className="font-display text-[clamp(2.5rem,10.5vw,4.35rem)] leading-[0.98] font-semibold tracking-[-0.01em] text-[#4b1e32]">
            Happy Birthday,
            <span className="block italic font-medium text-[#d14786]">
              {RECIPIENT.firstName} Sayang
            </span>
          </h1>
          <p className="font-display text-[clamp(1.05rem,3.8vw,1.3rem)] tracking-[0.04em] text-[#6a4c5b]">
            {RECIPIENT.fullName}
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[318px] text-[14.5px] leading-relaxed text-[#5c3e4d] sm:max-w-md sm:text-[15.5px]"
        >
          Selamat ulang tahun, {RECIPIENT.petName.replace(" ", "\u00A0")}. Walau
          jarak lagi memisahkan kita hari ini, semoga seluruh doa dan cintaku
          hangat sampai ke hatimu.
        </motion.p>
      </div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 pb-2"
      >
        <PrimaryButton variant="rose" onClick={onContinue} className="px-9">
          Lihat cerita kita
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </PrimaryButton>
      </motion.div>
    </SceneFrame>
  );
}
