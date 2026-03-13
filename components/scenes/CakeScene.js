"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Canvas } from "@react-three/fiber";
import { celebrate, popAt } from "@/utils/confetti";
import { useSound } from "@/lib/useSound";
import StarfieldBackground from "@/components/StarfieldBackground";
import CakeScene3D from "./CakeScene3D";

const CANDLE_COUNT = 5;

export default function CakeScene({ onComplete }) {
  const [lit, setLit] = useState(Array(CANDLE_COUNT).fill(true));
  const { playBlow } = useSound();

  const handleBlow = useCallback(
    (index, domEvent) => {
      playBlow();
      const x = domEvent?.clientX ?? window.innerWidth / 2;
      const y = domEvent?.clientY ?? window.innerHeight / 2;
      popAt(x, y);
      setLit((prev) => {
        if (!prev[index]) return prev;
        const next = [...prev];
        next[index] = false;
        if (next.every((l) => !l)) {
          celebrate();
          setTimeout(onComplete, 800);
        }
        return next;
      });
    },
    [onComplete, playBlow]
  );

  return (
    <motion.div
      className="fixed inset-0 flex flex-col bg-[#1a0a12] overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <StarfieldBackground />
      <motion.p
        className="font-heading text-[#FFB6C1] text-xl sm:text-2xl text-center px-4 pt-6 pb-2 z-10 pointer-events-none shrink-0"
        style={{ fontFamily: "var(--font-pacifico), cursive" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        Make a wish and blow the candles 🎂
      </motion.p>

      <div className="absolute inset-0 top-[5.5rem] bg-[#1a0a12]">
        <Canvas
          camera={{ position: [0, 0.8, 4.5], fov: 50 }}
          gl={{ antialias: true, alpha: false }}
          onCreated={({ gl }) => gl.setClearColor(0x1a0a12)}
          style={{ background: "#1a0a12" }}
        >
          <CakeScene3D lit={lit} onBlow={handleBlow} />
        </Canvas>
      </div>
    </motion.div>
  );
}
