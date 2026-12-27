"use client";

import { motion } from "framer-motion";

interface GiftBox3DProps {
  isOpening: boolean;
  onOpen: () => void;
}

const BURST_ITEMS = [
  { x: -120, y: -158, r: -140, size: 11, color: "#fff1d4", delay: 0.04 },
  { x: -86, y: -198, r: 95, size: 9, color: "#ff70b2", delay: 0.07 },
  { x: -42, y: -222, r: -65, size: 13, color: "#ffe0ee", delay: 0.02 },
  { x: 0, y: -234, r: 120, size: 12, color: "#f6e4bc", delay: 0.05 },
  { x: 46, y: -218, r: -110, size: 11, color: "#ff70b2", delay: 0.03 },
  { x: 92, y: -190, r: 85, size: 10, color: "#fff9f2", delay: 0.08 },
  { x: 124, y: -148, r: -155, size: 12, color: "#e8c98f", delay: 0.06 },
  { x: -108, y: -116, r: 75, size: 8, color: "#f5c7d9", delay: 0.1 },
  { x: 112, y: -110, r: -95, size: 8, color: "#f5c7d9", delay: 0.09 },
  { x: -58, y: -162, r: 180, size: 9, color: "#e8c98f", delay: 0.12 },
  { x: 64, y: -156, r: -160, size: 9, color: "#ff9ec8", delay: 0.11 },
];

/**
 * Razor-sharp vector-rendered luxury velvet & champagne-gold gift box.
 * Zero CSS 3D rasterization blur — stays tack-sharp at 3x/4x Retina DPR
 * across every iPhone, Android, and desktop display.
 */
export function GiftBox3D({ isOpening, onOpen }: GiftBox3DProps) {
  return (
    <div className="relative flex items-center justify-center">
      {/* Soft studio backlight halo */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute h-72 w-72 rounded-full blur-3xl sm:h-96 sm:w-96"
        animate={
          isOpening
            ? { scale: [1, 2.5], opacity: [0.6, 1] }
            : { scale: [0.95, 1.07, 0.95], opacity: [0.48, 0.78, 0.48] }
        }
        transition={
          isOpening
            ? { duration: 1.05, ease: [0.22, 1, 0.36, 1] }
            : { duration: 4.4, repeat: Infinity, ease: "easeInOut" }
        }
        style={{
          background:
            "radial-gradient(circle, rgba(255,220,236,0.65) 0%, rgba(255,112,178,0.34) 44%, transparent 72%)",
        }}
      />

      {/* Interactive button */}
      <button
        type="button"
        onClick={onOpen}
        disabled={isOpening}
        aria-label="Buka kado ulang tahunmu"
        className="group relative flex h-[280px] w-[270px] cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e8c98f] disabled:cursor-default sm:h-[320px] sm:w-[310px]"
      >
        {/* Ground contact shadow */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-5 h-9 w-52 rounded-[100%] bg-[#0c0106]/75 blur-xl sm:bottom-6 sm:w-60"
          animate={
            isOpening
              ? { scale: 1.28, opacity: 0.35 }
              : { scale: [1, 0.92, 1], opacity: [0.72, 0.52, 0.72] }
          }
          transition={
            isOpening
              ? { duration: 0.8 }
              : { duration: 4.2, repeat: Infinity, ease: "easeInOut" }
          }
        />

        {/* Burst particles emerging on open */}
        {isOpening && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center"
          >
            {BURST_ITEMS.map((item, i) => (
              <motion.span
                key={i}
                initial={{ x: 0, y: 0, scale: 0, opacity: 0, rotate: 0 }}
                animate={{
                  x: item.x,
                  y: item.y,
                  scale: [0, 1.25, 0],
                  opacity: [0, 1, 0],
                  rotate: item.r,
                }}
                transition={{
                  duration: 1.15,
                  delay: item.delay,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute block rounded-[2px]"
                style={{
                  width: `${item.size}px`,
                  height: `${item.size}px`,
                  backgroundColor: item.color,
                  boxShadow: `0 0 14px ${item.color}`,
                }}
              />
            ))}
          </div>
        )}

        {/* Gently floating crisp SVG gift box */}
        <motion.div
          className={`relative h-[250px] w-[250px] sm:h-[290px] sm:w-[290px] ${
            isOpening ? "" : "gentle-bob"
          }`}
          whileHover={isOpening ? undefined : { scale: 1.045, y: -4 }}
          whileTap={isOpening ? undefined : { scale: 0.96 }}
          transition={{ type: "spring", stiffness: 220, damping: 18 }}
        >
          <svg
            viewBox="0 0 320 320"
            className="h-full w-full overflow-visible drop-shadow-[0_18px_28px_rgba(12,2,8,0.45)]"
            aria-hidden="true"
          >
            <defs>
              {/* Velvet Pink Base Faces */}
              <linearGradient id="boxLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ee86b5" />
                <stop offset="48%" stopColor="#d1548b" />
                <stop offset="100%" stopColor="#9c2f61" />
              </linearGradient>
              <linearGradient id="boxRight" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#be4278" />
                <stop offset="52%" stopColor="#8c2553" />
                <stop offset="100%" stopColor="#581432" />
              </linearGradient>
              <linearGradient id="boxInner" x1="50%" y1="100%" x2="50%" y2="0%">
                <stop offset="0%" stopColor="#3c0e21" />
                <stop offset="55%" stopColor="#ffcf82" />
                <stop offset="100%" stopColor="#fff9eb" />
              </linearGradient>

              {/* Lid Surfaces */}
              <linearGradient id="lidTop" x1="15%" y1="10%" x2="85%" y2="90%">
                <stop offset="0%" stopColor="#ffc8e2" />
                <stop offset="42%" stopColor="#f089b8" />
                <stop offset="100%" stopColor="#c94b83" />
              </linearGradient>
              <linearGradient id="lidLeft" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f69bc4" />
                <stop offset="100%" stopColor="#c64b82" />
              </linearGradient>
              <linearGradient id="lidRight" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#c94e84" />
                <stop offset="100%" stopColor="#7a1e46" />
              </linearGradient>

              {/* Metallic Champagne-Gold Satin Ribbons */}
              <linearGradient id="goldBright" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#a67732" />
                <stop offset="28%" stopColor="#f7e2b2" />
                <stop offset="52%" stopColor="#fff4db" />
                <stop offset="76%" stopColor="#d6a558" />
                <stop offset="100%" stopColor="#8d6122" />
              </linearGradient>
              <linearGradient id="goldShade" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#7b531c" />
                <stop offset="35%" stopColor="#e2be79" />
                <stop offset="65%" stopColor="#c89748" />
                <stop offset="100%" stopColor="#654214" />
              </linearGradient>
              <linearGradient id="bowLoopLight" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fff7e6" />
                <stop offset="38%" stopColor="#f1cf8d" />
                <stop offset="78%" stopColor="#b88439" />
                <stop offset="100%" stopColor="#7d551e" />
              </linearGradient>
              <linearGradient id="bowLoopDeep" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f9e6bf" />
                <stop offset="52%" stopColor="#c99546" />
                <stop offset="100%" stopColor="#6e4716" />
              </linearGradient>
              <radialGradient id="pearlKnot" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="45%" stopColor="#fff0d4" />
                <stop offset="82%" stopColor="#d7a75b" />
                <stop offset="100%" stopColor="#946825" />
              </radialGradient>
              <radialGradient id="innerGlowBeam" cx="50%" cy="65%" r="55%">
                <stop offset="0%" stopColor="#fffef5" stopOpacity="0.98" />
                <stop offset="45%" stopColor="#ffe5a3" stopOpacity="0.65" />
                <stop offset="78%" stopColor="#ff88c2" stopOpacity="0.24" />
                <stop offset="100%" stopColor="#ff88c2" stopOpacity="0" />
              </radialGradient>

              {/* Soft ambient shadow under lid rim */}
              <linearGradient id="rimShadow" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#260413" stopOpacity="0.48" />
                <stop offset="100%" stopColor="#260413" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* INNER BOX OPENING (visible as lid lifts) */}
            <polygon points="160,92 254,132 160,174 66,132" fill="url(#boxInner)" />

            {/* RADIANT LIGHT BEAM POURING OUT */}
            <motion.ellipse
              cx="160"
              cy="126"
              rx="105"
              ry="72"
              fill="url(#innerGlowBeam)"
              animate={
                isOpening
                  ? { opacity: [0, 1, 1], scale: [0.4, 1.55, 1.85], y: [0, -28, -42] }
                  : { opacity: 0, scale: 0.4 }
              }
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "160px 132px" }}
            />

            {/* BOX BASE — Left Lit Face */}
            <polygon points="66,132 160,174 160,282 66,238" fill="url(#boxLeft)" />
            {/* Box Base — Left Vertical Gold Ribbon */}
            <polygon points="103,149 124,158 124,265 103,255" fill="url(#goldBright)" />
            {/* Subtle edge specular line */}
            <line x1="66" y1="132" x2="66" y2="238" stroke="rgba(255,244,248,0.32)" strokeWidth="1.2" />

            {/* BOX BASE — Right Shaded Face */}
            <polygon points="160,174 254,132 254,238 160,282" fill="url(#boxRight)" />
            {/* Box Base — Right Vertical Gold Ribbon */}
            <polygon points="196,158 217,149 217,255 196,265" fill="url(#goldShade)" />
            {/* Crisp center corner ridge highlight */}
            <line x1="160" y1="174" x2="160" y2="282" stroke="rgba(255,232,242,0.38)" strokeWidth="1.4" />

            {/* Cast shadow right below the overhanging lid */}
            <polygon points="66,132 160,174 160,192 66,149" fill="url(#rimShadow)" />
            <polygon points="160,174 254,132 254,149 160,192" fill="url(#rimShadow)" />

            {/* ANIMATED HINGED LID + SCULPTED SATIN BOW */}
            <motion.g
              animate={
                isOpening
                  ? {
                      y: [0, -10, -118],
                      x: [0, 2, 18],
                      rotate: [0, -4, 18],
                      opacity: [1, 1, 0.92],
                    }
                  : { y: 0, x: 0, rotate: 0, opacity: 1 }
              }
              transition={
                isOpening
                  ? { duration: 1.05, times: [0, 0.16, 1], ease: [0.22, 1, 0.36, 1] }
                  : undefined
              }
              style={{ transformOrigin: "160px 124px" }}
            >
              {/* Lid Left Rim */}
              <polygon points="56,111 160,157 160,185 56,139" fill="url(#lidLeft)" />
              <polygon points="96,129 119,139 119,167 96,157" fill="url(#goldBright)" />

              {/* Lid Right Rim */}
              <polygon points="160,157 264,111 264,139 160,185" fill="url(#lidRight)" />
              <polygon points="201,139 224,129 224,157 201,167" fill="url(#goldShade)" />

              {/* Lid Top Surface */}
              <polygon points="160,66 264,111 160,157 56,111" fill="url(#lidTop)" />
              {/* Top subtle inner border sheen */}
              <polygon
                points="160,68 261,111 160,155 59,111"
                fill="none"
                stroke="rgba(255,248,252,0.55)"
                strokeWidth="1.2"
              />

              {/* Cross Ribbons Across Lid Top */}
              <polygon points="96,94 119,84 224,129 201,139" fill="url(#goldBright)" />
              <polygon points="201,84 224,94 119,139 96,129" fill="url(#goldShade)" />
              <polygon points="201,84 224,94 119,139 96,129" fill="rgba(255,244,218,0.22)" />

              {/* Center Lid Specular Highlight */}
              <line x1="160" y1="157" x2="160" y2="185" stroke="rgba(255,244,248,0.48)" strokeWidth="1.4" />

              {/* Sculpted Layered Satin Bow */}
              {/* Soft shadow directly beneath bow on lid */}
              <ellipse cx="160" cy="116" rx="46" ry="16" fill="rgba(68,14,38,0.34)" />

              {/* Left trailing ribbon tail */}
              <path
                d="M153,108 C134,118 112,126 98,136 C106,138 118,139 124,136 C135,127 148,120 158,113 Z"
                fill="url(#bowLoopLight)"
                stroke="rgba(255,244,218,0.45)"
                strokeWidth="0.8"
              />
              {/* Right trailing ribbon tail */}
              <path
                d="M167,108 C186,118 208,126 222,136 C214,138 202,139 196,136 C185,127 172,120 162,113 Z"
                fill="url(#bowLoopDeep)"
                stroke="rgba(255,244,218,0.35)"
                strokeWidth="0.8"
              />

              {/* Back Left Loop */}
              <path
                d="M156,102 C136,64 88,62 94,94 C98,114 134,112 156,106 Z"
                fill="url(#bowLoopDeep)"
                stroke="rgba(255,244,218,0.55)"
                strokeWidth="0.9"
              />
              {/* Back Right Loop */}
              <path
                d="M164,102 C184,64 232,62 226,94 C222,114 186,112 164,106 Z"
                fill="url(#bowLoopDeep)"
                stroke="rgba(255,244,218,0.5)"
                strokeWidth="0.9"
              />

              {/* Front Left Sculpted Loop */}
              <path
                d="M157,104 C132,76 92,82 104,106 C113,124 140,116 157,109 Z"
                fill="url(#bowLoopLight)"
                stroke="rgba(255,249,235,0.75)"
                strokeWidth="1"
              />
              {/* Inner fold highlight left */}
              <path
                d="M148,103 C128,88 106,90 111,102"
                fill="none"
                stroke="rgba(255,255,255,0.65)"
                strokeWidth="1.6"
                strokeLinecap="round"
              />

              {/* Front Right Sculpted Loop */}
              <path
                d="M163,104 C188,76 228,82 216,106 C207,124 180,116 163,109 Z"
                fill="url(#bowLoopLight)"
                stroke="rgba(255,249,235,0.7)"
                strokeWidth="1"
              />
              {/* Inner fold highlight right */}
              <path
                d="M172,103 C192,88 214,90 209,102"
                fill="none"
                stroke="rgba(255,255,255,0.6)"
                strokeWidth="1.6"
                strokeLinecap="round"
              />

              {/* Top upright ribbon crest */}
              <path
                d="M154,101 C146,74 174,74 166,101 Z"
                fill="url(#bowLoopLight)"
                stroke="rgba(255,252,240,0.8)"
                strokeWidth="0.9"
              />

              {/* Center Pearl & Gold Knot */}
              <ellipse cx="160" cy="105" rx="14" ry="11.5" fill="url(#pearlKnot)" stroke="#fffaf0" strokeWidth="1" />
              <ellipse cx="155" cy="101" rx="4.5" ry="2.8" fill="rgba(255,255,255,0.85)" />
            </motion.g>

            {/* Crisp twinkling 4-point diamond stars around box */}
            <motion.path
              d="M68,78 L71,86 L79,89 L71,92 L68,100 L65,92 L57,89 L65,86 Z"
              fill="#fff3d6"
              animate={{ scale: [0.65, 1.15, 0.65], opacity: [0.45, 1, 0.45] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "68px 89px" }}
            />
            <motion.path
              d="M254,68 L256.5,75 L263.5,77.5 L256.5,80 L254,87 L251.5,80 L244.5,77.5 L251.5,75 Z"
              fill="#ffd0e6"
              animate={{ scale: [1.05, 0.6, 1.05], opacity: [0.95, 0.4, 0.95] }}
              transition={{ duration: 3.1, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "254px 77.5px" }}
            />
            <motion.path
              d="M266,204 L268,209.5 L273.5,211.5 L268,213.5 L266,219 L264,213.5 L258.5,211.5 L264,209.5 Z"
              fill="#ffe9b8"
              animate={{ scale: [0.7, 1.2, 0.7], opacity: [0.4, 0.95, 0.4] }}
              transition={{ duration: 2.9, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
              style={{ transformOrigin: "266px 211.5px" }}
            />
          </svg>
        </motion.div>
      </button>
    </div>
  );
}
