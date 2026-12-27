"use client";

import { AnimatePresence, MotionConfig } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { SCENES, type SceneId } from "@/data/experience";
import { MusicController } from "@/components/effects/MusicController";
import { ProgressIndicator } from "@/components/experience/ProgressIndicator";
import { GiftScene } from "@/components/scenes/GiftScene";
import { BirthdayScene } from "@/components/scenes/BirthdayScene";
import { StoryScene } from "@/components/scenes/StoryScene";
import { AboutHerScene } from "@/components/scenes/AboutHerScene";
import { GameScene } from "@/components/scenes/GameScene";
import { LetterScene } from "@/components/scenes/LetterScene";
import { FinaleScene } from "@/components/scenes/FinaleScene";

export function ExperienceShell() {
  const [currentScene, setCurrentScene] = useState<SceneId>("gift");
  const [isPaused, setIsPaused] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  const currentMeta = SCENES.find((s) => s.id === currentScene) ?? SCENES[0];

  useEffect(() => {
    const handleVisibility = () => setIsPaused(document.hidden);
    handleVisibility();
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  const goNext = useCallback(() => {
    setIsVideoPlaying(false);
    setCurrentScene((prev) => {
      const idx = SCENES.findIndex((s) => s.id === prev);
      return SCENES[Math.min(idx + 1, SCENES.length - 1)].id;
    });
  }, []);

  const goBack = useCallback(() => {
    setIsVideoPlaying(false);
    setCurrentScene((prev) => {
      const idx = SCENES.findIndex((s) => s.id === prev);
      return SCENES[Math.max(idx - 1, 0)].id;
    });
  }, []);

  const jumpTo = useCallback((scene: SceneId) => {
    setIsVideoPlaying(false);
    setCurrentScene(scene);
  }, []);

  const restart = useCallback(() => {
    setIsVideoPlaying(false);
    setCurrentScene("gift");
  }, []);

  return (
    <MotionConfig reducedMotion="never">
      <main
        className="viewport-shell"
        data-paused={isPaused ? "true" : "false"}
      >
        <div className="grain-overlay" aria-hidden="true" />

        <ProgressIndicator
          currentScene={currentScene}
          onBack={goBack}
          onJump={jumpTo}
        />

        <MusicController
          isDarkTheme={currentMeta.theme === "dark"}
          isVideoPlaying={isVideoPlaying}
        />

        <AnimatePresence mode="wait">
          {currentScene === "gift" && (
            <GiftScene key="gift" onComplete={goNext} />
          )}
          {currentScene === "birthday" && (
            <BirthdayScene key="birthday" onContinue={goNext} />
          )}
          {currentScene === "story" && (
            <StoryScene key="story" onContinue={goNext} />
          )}
          {currentScene === "about-her" && (
            <AboutHerScene key="about-her" onContinue={goNext} />
          )}
          {currentScene === "game" && (
            <GameScene key="game" onContinue={goNext} />
          )}
          {currentScene === "letter" && (
            <LetterScene key="letter" onContinue={goNext} />
          )}
          {currentScene === "finale" && (
            <FinaleScene
              key="finale"
              onReplay={restart}
              onVideoPlayingChange={setIsVideoPlaying}
            />
          )}
        </AnimatePresence>
      </main>
    </MotionConfig>
  );
}
