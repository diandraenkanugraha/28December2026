"use client";

import { motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
import { RECIPIENT, VIDEO_ASSET } from "@/data/experience";
import { FloatingAtmosphere } from "@/components/effects/FloatingAtmosphere";
import { ParticleLayer } from "@/components/effects/ParticleLayer";
import { PetalLayer } from "@/components/effects/PetalLayer";
import { SceneFrame } from "@/components/experience/SceneFrame";
import { PrimaryButton } from "@/components/ui/PrimaryButton";

interface FinaleSceneProps {
  onReplay: () => void;
  onVideoPlayingChange?: (playing: boolean) => void;
}

export function FinaleScene({
  onReplay,
  onVideoPlayingChange,
}: FinaleSceneProps) {
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    return () => {
      onVideoPlayingChange?.(false);
    };
  }, [onVideoPlayingChange]);

  return (
    <SceneFrame
      ariaLabel="Always You"
      background="radial-gradient(ellipse 92% 72% at 50% 42%, #7d254a 0%, #411227 52%, #1b060f 100%)"
    >
      <ParticleLayer tone="dark" showBokeh />
      <PetalLayer tone="dark" count={10} />
      <FloatingAtmosphere tone="dark" showCorners />

      {/* Top eyebrow */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 mt-14 flex flex-col items-center text-center sm:mt-16"
      >
        <p className="text-[11px] font-medium tracking-[0.26em] text-[#e8c98f] uppercase">
          Satu hal terakhir
        </p>
      </motion.div>

      {/* Center video + final romantic LDR dedication */}
      <div className="relative z-10 flex w-full max-w-md flex-1 flex-col items-center justify-center gap-5 py-2 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-[356px] sm:max-w-[420px]"
        >
          {/* Ambient glowing aura around video frame */}
          <div
            aria-hidden="true"
            className="halo-pulse pointer-events-none absolute -inset-3 rounded-[28px] bg-gradient-to-tr from-[#ff70b2]/30 via-[#e8c98f]/28 to-[#d9c8ea]/20 blur-xl"
          />
          <div className="relative rounded-[20px] border border-[#e8c98f]/55 bg-[#1a070f]/70 p-2 shadow-[0_24px_64px_rgba(12,2,8,0.68)] backdrop-blur-md">
            <div className="relative aspect-[636/480] w-full overflow-hidden rounded-[13px] bg-[#14050b]">
              {!videoError ? (
                <video
                  src={VIDEO_ASSET.src}
                  poster={VIDEO_ASSET.poster}
                  controls
                  playsInline
                  preload="metadata"
                  aria-label="Video ulang tahun spesial untuk Arini"
                  onPlay={() => onVideoPlayingChange?.(true)}
                  onPause={() => onVideoPlayingChange?.(false)}
                  onEnded={() => onVideoPlayingChange?.(false)}
                  onError={() => setVideoError(true)}
                  className="h-full w-full object-contain"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center px-6 text-center text-sm text-[#f5c7d9]">
                  Video belum bisa dimuat. Cek{" "}
                  <code>public/assets/video/birthday-message.mp4</code>.
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Central emotional climax */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-1.5"
        >
          <p className="mx-auto max-w-xs text-[13px] leading-relaxed text-[#f5c7d9]/90 sm:max-w-sm sm:text-[14px]">
            Walau lagi LDR dan aku belum bisa kasih kado langsung di depanmu,
            tolong selalu ingat satu hal ini:
          </p>
          <h1 className="font-display text-[clamp(2.25rem,9.5vw,3.7rem)] leading-[1.02] font-semibold tracking-[0.01em] text-[#fff9f2] drop-shadow-[0_6px_28px_rgba(255,112,178,0.45)]">
            I love you,{" "}
            <span className="italic text-[#f6e4bc]">my love.</span>
          </h1>
          <p className="font-display text-[clamp(1.2rem,4.4vw,1.6rem)] italic text-[#ffbcd9]">
            Selamat ulang tahun, {RECIPIENT.firstName}.
          </p>
        </motion.div>
      </div>

      {/* Replay action */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-col items-center gap-2 pb-2 text-center"
      >
        <PrimaryButton variant="ghost" onClick={onReplay} className="px-7">
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Ulangi dari awal
        </PrimaryButton>
        <p className="text-[11px] tracking-[0.18em] text-[#f5c7d9]/60 uppercase">
          {RECIPIENT.fullName} · {RECIPIENT.birthdayLabel}
        </p>
      </motion.div>
    </SceneFrame>
  );
}
