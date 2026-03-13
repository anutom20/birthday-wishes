import confetti from "canvas-confetti";

const PINK_GOLD_COLORS = ["#FFB6C1", "#FF69B4", "#FFD700", "#FFF5F7", "#FFC0CB"];

export function burst() {
  confetti({
    particleCount: 80,
    spread: 70,
    origin: { y: 0.6 },
    colors: PINK_GOLD_COLORS,
  });
}

export function celebrate() {
  confetti({
    particleCount: 150,
    spread: 100,
    origin: { y: 0.5 },
    colors: PINK_GOLD_COLORS,
  });
}

export function slowFall() {
  confetti({
    particleCount: 50,
    spread: 100,
    origin: { y: 0 },
    colors: PINK_GOLD_COLORS,
    scalar: 1.2,
    drift: 0.1,
  });
}

export function popAt(x, y) {
  confetti({
    particleCount: 30,
    spread: 60,
    origin: { x: x / window.innerWidth, y: y / window.innerHeight },
    colors: PINK_GOLD_COLORS,
  });
}
