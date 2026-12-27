"use client";

import { Disc3, Volume2, VolumeX } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

interface MusicControllerProps {
  isDarkTheme: boolean;
  isVideoPlaying: boolean;
}

/**
 * Persistent background audio for "P.S. I LOVE YOU" — Paul Partohap.
 * Attempts immediate autoplay on load; if blocked by browser autoplay policy,
 * starts seamlessly on the very first user tap anywhere on the page.
 * Automatically pauses while the finale video plays so audio never clashes.
 */
export function MusicController({
  isDarkTheme,
  isVideoPlaying,
}: MusicControllerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [userMuted, setUserMuted] = useState(false);
  const [needsGesture, setNeedsGesture] = useState(false);
  const wasPlayingBeforeVideoRef = useRef(false);

  const tryPlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || userMuted) return false;
    try {
      audio.volume = 0.52;
      await audio.play();
      setIsPlaying(true);
      setNeedsGesture(false);
      return true;
    } catch {
      setIsPlaying(false);
      setNeedsGesture(true);
      return false;
    }
  }, [userMuted]);

  // Attempt immediate autoplay on mount
  useEffect(() => {
    void tryPlay();
  }, [tryPlay]);

  // Fallback: start instantly on the very first user interaction if blocked
  useEffect(() => {
    if (!needsGesture || userMuted || isVideoPlaying) return;

    const unlock = () => {
      void tryPlay();
    };

    window.addEventListener("pointerdown", unlock, { once: true, passive: true });
    window.addEventListener("touchstart", unlock, { once: true, passive: true });
    window.addEventListener("keydown", unlock, { once: true });

    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("touchstart", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, [needsGesture, userMuted, isVideoPlaying, tryPlay]);

  // Duck / pause background song while the finale video plays
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isVideoPlaying) {
      wasPlayingBeforeVideoRef.current = !audio.paused;
      audio.pause();
      setIsPlaying(false);
    } else if (wasPlayingBeforeVideoRef.current && !userMuted) {
      wasPlayingBeforeVideoRef.current = false;
      void tryPlay();
    }
  }, [isVideoPlaying, userMuted, tryPlay]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      setUserMuted(true);
      audio.pause();
      setIsPlaying(false);
    } else {
      setUserMuted(false);
      audio.volume = 0.52;
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          setNeedsGesture(false);
        })
        .catch(() => setIsPlaying(false));
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/assets/audio/ps-i-love-you.mp3"
        loop
        preload="auto"
        playsInline
      />

      <button
        type="button"
        onClick={togglePlay}
        aria-label={isPlaying ? "Matikan musik latar" : "Putar lagu P.S. I LOVE YOU"}
        title={isPlaying ? "P.S. I LOVE YOU — Pause" : "P.S. I LOVE YOU — Play"}
        className={`fixed right-3.5 bottom-[max(1.45rem,env(safe-area-inset-bottom))] z-40 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition-all duration-300 active:scale-95 sm:right-24 sm:bottom-auto sm:top-[max(1rem,env(safe-area-inset-top))] sm:w-auto sm:gap-2 sm:px-3 ${
          isDarkTheme
            ? "border-[#ff9ec8]/45 bg-[#2b0b18]/78 text-[#fff4f8] shadow-[0_8px_24px_rgba(255,92,168,0.34)] hover:bg-[#461327]/90"
            : "border-[#c95788]/30 bg-[#fff9f2]/92 text-[#5f223b] shadow-[0_8px_24px_rgba(159,57,100,0.18)] hover:bg-white"
        }`}
      >
        <Disc3
          className={`h-4 w-4 shrink-0 ${
            isPlaying ? "vinyl-spin text-[#ff70b2]" : "opacity-65"
          }`}
          aria-hidden="true"
        />

        {isPlaying ? (
          <span className="hidden h-3.5 items-end gap-[2.5px] sm:flex" aria-hidden="true">
            <span className="eq-bar min-h-[4px] w-[2.5px] rounded-full bg-[#ff70b2]" style={{ animationDelay: "0s" }} />
            <span className="eq-bar min-h-[4px] w-[2.5px] rounded-full bg-[#ff70b2]" style={{ animationDelay: "0.22s" }} />
            <span className="eq-bar min-h-[4px] w-[2.5px] rounded-full bg-[#ff70b2]" style={{ animationDelay: "0.4s" }} />
          </span>
        ) : (
          <span className="hidden text-[11px] font-medium tracking-[0.03em] sm:inline">
            {needsGesture ? "Tap musik" : "Paused"}
          </span>
        )}

        <span className="hidden sm:inline-flex">
          {isPlaying ? (
            <Volume2 className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
          ) : (
            <VolumeX className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
          )}
        </span>
      </button>
    </>
  );
}
