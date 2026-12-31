"use client";
import { AnimatePresence, motion } from "framer-motion";

const COLORS = [
  "#ff6eab",
  "#ffc0db",
  "#87d2fb",
  "#55bcf2",
  "#ff99c6",
  "#b5e4ff",
  "#f04b93",
  "#299ee0",
];

// Deterministic confetti specs so SSR/client match and no Math.random in render
const PIECES = Array.from({ length: 42 }, (_, i) => ({
  id: i,
  left: `${(i * 2.38 + (i % 5) * 1.1) % 98}%`,
  size: i % 3 === 0 ? 11 : 8,
  isCircle: i % 4 === 0,
  color: COLORS[i % COLORS.length],
  delay: (i % 10) * 0.12,
  duration: 2.2 + (i % 5) * 0.35,
  drift: ((i % 7) - 3) * 26,
  rotate: ((i % 6) - 2.5) * 220,
}));

export default function ConfettiRain({ active }) {
  return (
    <div className="confetti-layer" aria-hidden="true">
      <AnimatePresence>
        {active &&
          PIECES.map((p) => (
            <motion.span
              key={p.id}
              className="confetti-piece"
              style={{
                left: p.left,
                width: p.size,
                height: p.isCircle ? p.size : p.size * 1.6,
                borderRadius: p.isCircle ? "50%" : "3px",
                backgroundColor: p.color,
              }}
              initial={{ y: -24, x: 0, opacity: 1, rotate: 0 }}
              animate={{
                y: "105vh",
                x: p.drift,
                opacity: [1, 1, 0.9, 0],
                rotate: p.rotate,
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                ease: "easeIn",
              }}
            />
          ))}
      </AnimatePresence>
    </div>
  );
}
