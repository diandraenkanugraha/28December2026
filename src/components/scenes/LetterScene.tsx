"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { useState } from "react";
import { LETTER_CONTENT } from "@/data/experience";
import { FloatingAtmosphere } from "@/components/effects/FloatingAtmosphere";
import { ParticleLayer } from "@/components/effects/ParticleLayer";
import { PetalLayer } from "@/components/effects/PetalLayer";
import { SceneFrame } from "@/components/experience/SceneFrame";
import { PrimaryButton } from "@/components/ui/PrimaryButton";

interface LetterSceneProps {
  onContinue: () => void;
}

export function LetterScene({ onContinue }: LetterSceneProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <SceneFrame
      ariaLabel="Surat Untukmu"
      background="radial-gradient(ellipse 88% 72% at 50% 36%, #fffaf4 0%, #f8e5e8 55%, #efd2df 100%)"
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
          Ditulis dengan sepenuh hati
        </p>
        <h1 className="font-display mt-1 text-[clamp(2rem,8vw,3.1rem)] leading-[1.06] font-semibold text-[#4b1e32]">
          Surat kecil <span className="italic font-medium text-[#d14786]">untukmu</span>
        </h1>
        <p className="mt-1 max-w-xs text-[13px] leading-snug text-[#6a4c5b] sm:max-w-sm">
          Walau belum bisa memelukmu langsung hari ini, semoga hangatnya sampai.
        </p>
      </motion.div>

      {/* Center: Animated 3D Wax-Seal Envelope OR Opened Ivory Stationery */}
      <div className="relative z-10 flex w-full max-w-md flex-1 flex-col items-center justify-center py-2">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.div
              key="envelope"
              initial={{ opacity: 0, scale: 0.88, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: -18 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="envelope-perspective flex flex-col items-center gap-5"
            >
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="halo-pulse absolute -inset-4 rounded-[28px] bg-gradient-to-tr from-[#ff70b2]/25 via-[#f6e4bc]/35 to-[#d9c8ea]/25 blur-xl"
                />
                <button
                  type="button"
                  onClick={() => setIsOpen(true)}
                  aria-label="Ketuk segel lilin untuk membuka surat"
                  className="sheen-sweep group relative flex h-[204px] w-[294px] cursor-pointer items-center justify-center overflow-hidden rounded-[16px] border border-[#d8b482]/65 bg-gradient-to-b from-[#fffcf7] to-[#f4e2d3] shadow-[0_28px_64px_rgba(100,40,63,0.24)] transition-transform duration-300 hover:-translate-y-1.5 sm:h-[228px] sm:w-[342px]"
                >
                  {/* Envelope side folds */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 342 228"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-0 h-full w-full rounded-[15px]"
                  >
                    <polygon points="0,0 171,126 0,228" fill="rgba(232,201,143,0.18)" />
                    <polygon points="342,0 171,126 342,228" fill="rgba(201,155,85,0.16)" />
                    <polygon points="0,228 171,118 342,228" fill="rgba(255,249,242,0.78)" />
                    <line x1="0" y1="228" x2="171" y2="118" stroke="rgba(201,155,85,0.34)" strokeWidth="1" />
                    <line x1="342" y1="228" x2="171" y2="118" stroke="rgba(201,155,85,0.34)" strokeWidth="1" />
                  </svg>

                  {/* Envelope top triangular flap */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[128px] origin-top transition-transform duration-500 group-hover:[transform:rotateX(22deg)] sm:h-[140px]"
                    style={{
                      clipPath: "polygon(0 0, 100% 0, 50% 94%)",
                      background:
                        "linear-gradient(180deg, #fffcf7 0%, #f1dfd0 100%)",
                      filter: "drop-shadow(0 6px 10px rgba(100,40,63,0.14))",
                    }}
                  />

                  {/* Wax Seal with embossed 'A' */}
                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                    whileHover={{ scale: 1.12 }}
                    whileTap={{ scale: 0.92 }}
                    className="relative z-10 mt-6 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#f6e4bc]/75 shadow-[0_12px_28px_rgba(100,24,52,0.42),inset_0_2px_8px_rgba(255,220,232,0.4)] sm:mt-8 sm:h-[72px] sm:w-[72px]"
                    style={{
                      background:
                        "radial-gradient(circle at 32% 28%, #df5b95 0%, #9b2c5c 58%, #5b1834 100%)",
                    }}
                  >
                    <span className="font-display text-3xl italic font-semibold text-[#faecd0]">
                      A
                    </span>
                  </motion.div>

                  <span className="sr-only">Buka surat</span>
                </button>
              </div>

              <p className="text-[13px] tracking-[0.06em] text-[#6a4c5b]">
                Ketuk segel lilin untuk membuka surat
              </p>
            </motion.div>
          ) : (
            <motion.article
              key="stationery"
              initial={{ opacity: 0, y: 34, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 170, damping: 22 }}
              className="relative flex max-h-[54svh] w-full flex-col rounded-[22px] border border-[#d8b482]/60 bg-[#fffcf7] p-6 shadow-[0_26px_64px_rgba(100,40,63,0.2)] sm:p-7"
            >
              <div
                aria-hidden="true"
                className="mx-auto mb-3 h-[2px] w-16 rounded-full bg-gradient-to-r from-transparent via-[#c99b55] to-transparent"
              />

              {LETTER_CONTENT.isPlaceholder && (
                <p className="mb-3 rounded-full border border-[#c99b55]/35 bg-[#fce7f0]/65 px-3 py-1 text-center text-[11px] font-medium text-[#7b4b25]">
                  Menunggu surat pribadimu — akan kita isi di langkah berikutnya
                </p>
              )}

              <div className="letter-scroll flex-1 space-y-3.5 pr-1 text-left">
                <p className="font-display text-[21.5px] leading-snug italic font-medium text-[#64283f]">
                  {LETTER_CONTENT.greeting}
                </p>
                {LETTER_CONTENT.paragraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="whitespace-pre-line text-[15px] leading-[1.7] text-[#392631]"
                  >
                    {paragraph}
                  </p>
                ))}
                <div className="pt-1.5">
                  {LETTER_CONTENT.closing && (
                    <p className="text-[14px] text-[#6a4c5b]">
                      {LETTER_CONTENT.closing}
                    </p>
                  )}
                  <p className="font-display mt-0.5 text-[24px] italic font-semibold text-[#d14786]">
                    {LETTER_CONTENT.signature}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#e8c98f]/35 pt-3">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 text-[12px] font-medium text-[#6a4c5b] hover:text-[#4b1e32]"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  Lipat amplop lagi
                </button>
              </div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom CTA */}
      <div className="relative z-10 pb-2">
        <PrimaryButton variant="rose" onClick={onContinue} className="px-9">
          Satu hal terakhir…
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </PrimaryButton>
      </div>
    </SceneFrame>
  );
}
