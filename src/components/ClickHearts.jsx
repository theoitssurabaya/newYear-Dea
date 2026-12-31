"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const SYMBOLS = ["💗", "💙", "✨", "💕", "🌸", "💖"];

export default function ClickHearts() {
  const [bursts, setBursts] = useState([]);

  useEffect(() => {
    let nextId = 0;

    const handlePointerDown = (e) => {
      const id = nextId++;
      const symbol = SYMBOLS[id % SYMBOLS.length];
      const driftX = (Math.random() - 0.5) * 44;
      const rotate = (Math.random() - 0.5) * 50;

      setBursts((prev) => [
        ...prev.slice(-14),
        { id, x: e.clientX, y: e.clientY, symbol, driftX, rotate },
      ]);

      setTimeout(() => {
        setBursts((prev) => prev.filter((item) => item.id !== id));
      }, 850);
    };

    window.addEventListener("pointerdown", handlePointerDown);
    return () => window.removeEventListener("pointerdown", handlePointerDown);
  }, []);

  return (
    <div className="click-hearts-layer" aria-hidden="true">
      <AnimatePresence>
        {bursts.map((b) => (
          <motion.span
            key={b.id}
            className="click-heart"
            style={{ left: b.x, top: b.y }}
            initial={{ opacity: 1, scale: 0.4, x: -10, y: -10, rotate: 0 }}
            animate={{
              opacity: 0,
              scale: 1.25,
              x: -10 + b.driftX,
              y: -78,
              rotate: b.rotate,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {b.symbol}
          </motion.span>
        ))}
      </AnimatePresence>
    </div>
  );
}
