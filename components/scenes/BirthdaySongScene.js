"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { BIRTHDAY_NAME } from "@/lib/config";
import StarfieldBackground from "@/components/StarfieldBackground";

const CHARACTERS = ["🎂", "🍕", "🎮"];

export default function BirthdaySongScene({ onComplete }) {
  const [showHearts, setShowHearts] = useState(true);

  useEffect(() => {
    const t = setTimeout(onComplete, 10000);
    return () => clearTimeout(t);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 flex flex-col items-center justify-center bg-[#1a0a12] overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <StarfieldBackground />
      {/* Floating hearts */}
      {showHearts &&
        Array.from({ length: 12 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute text-2xl opacity-60"
            style={{
              left: `${10 + (i * 7) % 80}%`,
              top: `${10 + (i * 11) % 80}%`,
            }}
            animate={{
              y: [0, -15, 0],
              opacity: [0.4, 0.8, 0.4],
            }}
            transition={{
              duration: 2 + (i % 3),
              repeat: Infinity,
              delay: i * 0.2,
            }}
          >
            💖
          </motion.span>
        ))}

      <div className="relative z-10 flex flex-col items-center gap-6 px-4">
        <motion.div
          className="flex gap-6 text-4xl sm:text-5xl"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
        >
          {CHARACTERS.map((c, i) => (
            <motion.span
              key={c}
              animate={{ y: [0, -5, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            >
              {c}
            </motion.span>
          ))}
        </motion.div>

        <motion.p
          className="font-heading text-[#FFB6C1] text-2xl sm:text-3xl text-center flex items-center justify-center gap-3 flex-wrap"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <span className="text-3xl">🎮</span>
          🎵 Happy Birthday To You
          <span className="text-3xl">🎮</span>
        </motion.p>

        <motion.h1
          className="font-fancy text-4xl sm:text-5xl md:text-6xl text-center text-[#FFB6C1]"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, type: "spring", stiffness: 150 }}
        >
          Happy Birthday {BIRTHDAY_NAME} 💖
        </motion.h1>
      </div>
    </motion.div>
  );
}
