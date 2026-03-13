"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { WISH_MESSAGES, WISH_IMAGE_SRC } from "@/lib/config";
import StarfieldBackground from "@/components/StarfieldBackground";
import ScratchCard from "@/components/ScratchCard";

const WISH_COLORS = [
  "#FFB6C1",
  "#FFD700",
  "#FFFFFF",
  "#98FB98",
  "#87CEEB",
  "#DDA0DD",
  "#FF69B4",
  "#FFA07A",
];

export default function WishesBox({ onComplete }) {
  const [opened, setOpened] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);
  const [cardRevealed, setCardRevealed] = useState(false);

  const textWishes = WISH_MESSAGES;
  const totalCards = textWishes.length + 1;
  const isImageCard = cardIndex === textWishes.length;
  const currentMessage = isImageCard ? null : textWishes[cardIndex];
  const isLastCard = cardIndex >= totalCards - 1;

  const handleCardScratched = () => {
    setCardRevealed(true);
  };

  const handleNext = () => {
    if (isLastCard) {
      onComplete();
    } else {
      setCardIndex((i) => i + 1);
      setCardRevealed(false);
    }
  };

  return (
    <motion.div
      className="fixed inset-0 flex flex-col items-center justify-center bg-[#1a0a12] overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <StarfieldBackground />
      {!opened ? (
        <motion.div
          className="flex flex-col items-center gap-6 cursor-pointer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setOpened(true)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === "Enter" && setOpened(true)}
        >
          <p className="font-heading text-[#FFB6C1] text-xl sm:text-2xl text-center px-4">
            Open your birthday wishes ✨
          </p>
          <motion.button
            type="button"
            onClick={(e) => { e.stopPropagation(); setOpened(true); }}
            className="text-6xl sm:text-7xl focus:outline-none hover:scale-110 transition-transform cursor-pointer"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            🎁
          </motion.button>
        </motion.div>
      ) : (
        <div className={`flex flex-col items-center gap-6 px-4 w-full ${cardIndex === textWishes.length ? "max-w-xl" : "max-w-lg"}`}>
          <motion.p
            className="font-heading text-[#FFB6C1] text-lg sm:text-xl text-center px-4"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Scratch the card to reveal your wishes ✨
          </motion.p>
          <p className="text-[#FFB6C1]/80 text-sm text-center">
            {cardIndex + 1} of {totalCards}
          </p>
          <AnimatePresence mode="wait">
            <ScratchCard
              key={cardIndex}
              text={isImageCard ? "" : (cardIndex === textWishes.length - 1 ? `💌 ${currentMessage}` : currentMessage)}
              textColor={WISH_COLORS[cardIndex % WISH_COLORS.length]}
              imageSrc={isImageCard ? WISH_IMAGE_SRC : undefined}
              onComplete={handleCardScratched}
            />
          </AnimatePresence>
          {!cardRevealed && !isLastCard && (
            <motion.p
              className="text-[#FFB6C1]/70 text-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              Keep scratching to see the next wish
            </motion.p>
          )}
          {cardRevealed && (
            <motion.div
              className="flex flex-wrap items-center justify-center gap-3"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {cardIndex === textWishes.length && (
                <a
                  href={WISH_IMAGE_SRC}
                  download="gamer_isha_cone.png"
                  className="px-5 py-3 rounded-xl bg-[#FFD700] text-gray-900 font-medium cursor-pointer no-underline hover:opacity-90 transition-opacity"
                >
                  Download
                </a>
              )}
              <motion.button
                type="button"
                onClick={handleNext}
                className="px-6 py-3 rounded-xl bg-[#FF69B4] text-white font-medium cursor-pointer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                Next wish
              </motion.button>
            </motion.div>
          )}
        </div>
      )}
    </motion.div>
  );
}
