"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { toast } from "sonner";
import { LOVE_MESSAGES } from "@/data/memories";

export default function LoveButton({ label = "Kirim Peluk buat Dea" }) {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    const message = LOVE_MESSAGES[count % LOVE_MESSAGES.length];
    setCount((c) => c + 1);
    toast.success(message, { duration: 4000 });
  };

  return (
    <motion.button
      type="button"
      className="btn-secondary"
      whileTap={{ scale: 0.94 }}
      whileHover={{ scale: 1.03 }}
      onClick={handleClick}
    >
      <Heart size={18} fill="currentColor" />
      <span>{label}</span>
    </motion.button>
  );
}
