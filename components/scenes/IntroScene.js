"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSound } from "@/lib/useSound";
import StarfieldBackground from "@/components/StarfieldBackground";

export default function IntroScene({ onComplete }) {
  const [showButton, setShowButton] = useState(false);
  const { playMusic } = useSound();

  const handleStart = () => {
    playMusic(); // stops any previous music then starts birthday track
    onComplete();
  };

  return (
    <motion.div
      className="fixed inset-0 flex flex-col items-center justify-center bg-[#1a0a12] overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <StarfieldBackground />

      <div className="relative z-10 flex flex-col items-center justify-center gap-8 px-6 text-center">
        <AnimatePresence>
          <motion.p
            className="font-heading text-xl sm:text-2xl text-[#FFB6C1] max-w-md"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            onAnimationComplete={() =>
              setTimeout(() => setShowButton(true), 800)
            }
          >
            Hey Gamer Isha , today there is something special for you...
          </motion.p>
        </AnimatePresence>

        <AnimatePresence>
          {showButton && (
            <motion.button
              onClick={handleStart}
              className="relative px-8 py-4 rounded-2xl bg-gradient-to-r from-[#FF69B4] to-[#FFB6C1] text-white font-heading text-lg shadow-lg hover:scale-105 transition-transform cursor-pointer"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Sparkles */}
              <span className="absolute -top-1 -right-1 text-yellow-300">
                ✨
              </span>
              <span className="absolute -top-1 -left-1 text-yellow-300">
                ✨
              </span>
              <span className="absolute -bottom-1 -right-2 text-yellow-300">
                ✨
              </span>
              <span className="absolute -bottom-1 -left-2 text-yellow-300">
                ✨
              </span>
              Open Your Birthday Surprise 🎁
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
