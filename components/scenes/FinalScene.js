"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { slowFall } from "@/utils/confetti";
import StarfieldBackground from "@/components/StarfieldBackground";

export default function FinalScene({ onComplete }) {
  useEffect(() => {
    slowFall();
    const interval = setInterval(slowFall, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      className="fixed inset-0 flex flex-col items-center justify-center bg-[#1a0a12] overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <StarfieldBackground />
      <motion.p
        className="font-heading text-[#FFB6C1] text-2xl sm:text-3xl text-center px-6 mb-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        Happy Birthday once again ❤️
      </motion.p>

      <motion.button
        type="button"
        onClick={onComplete}
        className="px-8 py-4 rounded-2xl bg-gradient-to-r from-[#FF69B4] to-[#FFB6C1] text-white font-heading text-lg shadow-lg"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.98 }}
      >
        Replay the magic
      </motion.button>
    </motion.div>
  );
}
