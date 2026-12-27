"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { RECIPIENT } from "@/data/experience";
import { FloatingAtmosphere } from "@/components/effects/FloatingAtmosphere";
import { GiftBox3D } from "@/components/effects/GiftBox3D";
import { MatrixRainBg } from "@/components/effects/MatrixRainBg";
import { PetalLayer } from "@/components/effects/PetalLayer";
import { SceneFrame } from "@/components/experience/SceneFrame";
import { PrimaryButton } from "@/components/ui/PrimaryButton";

interface GiftSceneProps {
  onComplete: () => void;
}

export function GiftScene({ onComplete }: GiftSceneProps) {
  const [isOpening, setIsOpening] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    timerRef.current = window.setTimeout(() => {
      onComplete();
    }, 1220);
  };

  return (
    <SceneFrame ariaLabel="Kado Untukmu" background="#14040a">
      {/* Cascading glowing pink "HAPPY BIRTHDAY ARINI" matrix rain */}
      <MatrixRainBg />

      {/* Center soft dark spotlight vignette so text & 3D gift pop crisply */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 58% at 50% 48%, rgba(28,6,16,0.72) 0%, rgba(18,4,10,0.42) 55%, rgba(10,2,6,0.58) 100%)",
        }}
      />

      <PetalLayer tone="dark" count={8} />
      <FloatingAtmosphere tone="dark" showCorners />

      {/* Expanding golden-pink shockwave when gift opens */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: isOpening ? [0, 0.3, 0.96] : 0 }}
        transition={{ duration: 1.12, ease: [0.4, 0, 0.2, 1] }}
        style={{
          background:
            "radial-gradient(circle at 50% 48%, #fff9f2 0%, #ffd5e8 48%, #ff70b2 100%)",
        }}
      />

      {/* Top headline */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mt-14 flex flex-col items-center text-center sm:mt-16"
      >
        <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#ff9ec8]/45 bg-[#2a0817]/70 px-4 py-1.5 text-[11px] font-medium tracking-[0.22em] text-[#ffdce9] uppercase shadow-[0_0_24px_rgba(255,112,178,0.28)] backdrop-blur-md">
          <Sparkles className="h-3 w-3 text-[#ff8ac2]" aria-hidden="true" />
          {RECIPIENT.birthdayLabel} · Spesial buat kamu
        </p>
        <h1 className="font-display max-w-sm text-[clamp(2.15rem,8.4vw,3.55rem)] leading-[1.06] font-semibold text-[#fff9f2] drop-shadow-[0_6px_28px_rgba(255,112,178,0.45)] sm:max-w-lg">
          Hadiah kecil dari jauh,{" "}
          <span className="italic font-medium text-[#ff9ec8]">
            khusus untukmu.
          </span>
        </h1>
      </motion.div>

      {/* Centerpiece 3D gift box with pulsing neon rings */}
      <motion.div
        initial={{ opacity: 0, scale: 0.82, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.05, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-1 items-center justify-center"
      >
        {/* Expanding pulse rings */}
        <span
          aria-hidden="true"
          className="ring-pulse pointer-events-none absolute h-52 w-52 rounded-full border border-[#ff70b2]/45 sm:h-64 sm:w-64"
        />
        <span
          aria-hidden="true"
          className="ring-pulse pointer-events-none absolute h-52 w-52 rounded-full border border-[#e8c98f]/40 sm:h-64 sm:w-64"
          style={{ animationDelay: "1.7s" }}
        />

        <GiftBox3D isOpening={isOpening} onOpen={handleOpen} />
      </motion.div>

      {/* Bottom safe-area action */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-col items-center gap-2.5 pb-2 text-center"
      >
        <PrimaryButton
          variant="gold"
          onClick={handleOpen}
          disabled={isOpening}
          className="px-9 shadow-[0_12px_36px_rgba(255,112,178,0.42)]"
        >
          {isOpening ? "Membuka kado..." : "Buka kadomu"}
        </PrimaryButton>
        <p className="text-[12px] tracking-[0.06em] text-[#ffd3e6]/85">
          Untuk {RECIPIENT.fullName}, {RECIPIENT.petName}
        </p>
      </motion.div>
    </SceneFrame>
  );
}
