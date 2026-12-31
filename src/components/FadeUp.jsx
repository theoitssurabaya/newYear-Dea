"use client";
import { motion } from "framer-motion";

export default function FadeUp({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 26, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.12 }}
      transition={{
        type: "spring",
        stiffness: 210,
        damping: 22,
        delay: Math.min(delay, 0.18),
      }}
    >
      {children}
    </motion.div>
  );
}
