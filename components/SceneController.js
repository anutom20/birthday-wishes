"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { SCENES, getNextScene, getFirstScene } from "@/lib/sceneState";
import IntroScene from "./scenes/IntroScene";
import BalloonGame from "./scenes/BalloonGame";
import CakeScene from "./scenes/CakeScene";
import BirthdaySongScene from "./scenes/BirthdaySongScene";
import WishesBox from "./scenes/WishesBox";
import FinalScene from "./scenes/FinalScene";

const SCENE_MAP = {
  [SCENES.INTRO]: IntroScene,
  [SCENES.BALLOONS]: BalloonGame,
  [SCENES.CAKE]: CakeScene,
  [SCENES.BIRTHDAY]: BirthdaySongScene,
  [SCENES.WISHES]: WishesBox,
  [SCENES.FINAL]: FinalScene,
};

export default function SceneController() {
  const [scene, setScene] = useState(SCENES.INTRO);

  const goToNext = () => {
    const next = getNextScene(scene);
    if (next) setScene(next);
  };

  const replay = () => {
    setScene(getFirstScene());
  };

  const CurrentScene = SCENE_MAP[scene];
  if (!CurrentScene) return null;

  return (
    <AnimatePresence mode="wait">
      <CurrentScene
        key={scene}
        onComplete={scene === SCENES.FINAL ? replay : goToNext}
        onReplay={replay}
      />
    </AnimatePresence>
  );
}
