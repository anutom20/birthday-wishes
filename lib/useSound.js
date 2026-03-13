"use client";

import { useCallback, useRef } from "react";

/** Ref to current music instance so we can stop it when starting fresh */
let currentMusic = null;

/**
 * Optional sound helper using HTML5 Audio.
 * Add files to public/sounds/ (pop.mp3, blow.mp3, birthday-music.mp3) to enable.
 */
export function useSound() {
  const play = useCallback((filename, options = {}) => {
    if (typeof window === "undefined") return;
    try {
      const audio = new Audio(`/sounds/${filename}`);
      audio.volume = options.volume ?? 0.5;
      if (options.loop) audio.loop = true;
      audio.play().catch(() => {});
      if (options.loop) currentMusic = audio;
    } catch (_) {}
  }, []);

  const stopMusic = useCallback(() => {
    if (typeof window === "undefined") return;
    if (currentMusic) {
      currentMusic.pause();
      currentMusic.currentTime = 0;
      currentMusic = null;
    }
  }, []);

  const playMusic = useCallback(() => {
    stopMusic();
    play("birthday-music.mp3", { volume: 0.3, loop: true });
  }, [play, stopMusic]);

  return {
    playPop: () => play("pop.mp3", { volume: 0.4 }),
    playBlow: () => play("blow.mp3", { volume: 0.4 }),
    playMusic,
    stopMusic,
  };
}
