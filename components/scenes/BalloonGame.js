"use client";

import { useState, useCallback, useMemo } from "react";
import { motion } from "framer-motion";
import { Canvas } from "@react-three/fiber";
import { popAt, celebrate } from "@/utils/confetti";
import { useSound } from "@/lib/useSound";
import StarfieldBackground from "@/components/StarfieldBackground";
import BalloonGameScene3D from "./BalloonGameScene3D";

const BALLOON_COUNT = 8;

export default function BalloonGame({ onComplete }) {
  const [poppedIds, setPoppedIds] = useState(new Set());
  const { playPop } = useSound();

  const handlePop = useCallback(
    (id, nativeEvent) => {
      if (poppedIds.has(id)) return;
      const nextPopped = new Set([...poppedIds, id]);
      setPoppedIds(nextPopped);
      playPop();
      popAt(nativeEvent.clientX, nativeEvent.clientY);
      if (nextPopped.size >= BALLOON_COUNT) {
        celebrate();
        setTimeout(onComplete, 600);
      }
    },
    [poppedIds, onComplete, playPop]
  );

  const visibleBalloonIds = useMemo(
    () => Array.from({ length: BALLOON_COUNT }, (_, i) => i).filter((id) => !poppedIds.has(id)),
    [poppedIds]
  );

  return (
    <motion.div
      className="fixed inset-0 flex flex-col items-center justify-center bg-[#1a0a12] overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <StarfieldBackground />

      <motion.p
        className="font-heading text-[#FFB6C1] text-xl sm:text-2xl text-center px-4 mb-4 z-10 pointer-events-none"
        style={{ fontFamily: "var(--font-pacifico), cursive" }}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        Pop all the balloons to start the celebration!
      </motion.p>

      <div className="absolute inset-0 top-[4rem] bg-[#1a0a12]">
        <Canvas
          camera={{ position: [0, 0, 6], fov: 45 }}
          gl={{ antialias: true, alpha: false }}
          onCreated={({ gl }) => gl.setClearColor(0x1a0a12)}
          style={{ background: "#1a0a12" }}
        >
          <BalloonGameScene3D balloonIds={visibleBalloonIds} onPop={handlePop} />
        </Canvas>
      </div>
    </motion.div>
  );
}
