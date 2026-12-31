"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Cake, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { BIRTHDAY_WISHES } from "@/data/memories";

export default function WishCandle() {
  const [blown, setBlown] = useState(false);
  const [wishIdx, setWishIdx] = useState(0);

  const handleBlow = () => {
    setBlown(true);
    toast.success(BIRTHDAY_WISHES[wishIdx % BIRTHDAY_WISHES.length], {
      duration: 5000,
    });
    setWishIdx((i) => i + 1);
  };

  return (
    <div className="wish-box">
      <motion.div
        animate={blown ? { scale: [1, 1.18, 1], rotate: [0, -6, 6, 0] } : { scale: 1 }}
        transition={{ duration: 0.5 }}
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: 64,
          height: 64,
          borderRadius: "50%",
          background: blown ? "var(--blue-200)" : "var(--pink-200)",
          color: blown ? "var(--blue-600)" : "var(--pink-600)",
          border: blown ? "2.5px solid var(--blue-400)" : "2.5px solid var(--pink-400)",
          boxShadow: blown ? "0 4px 0 var(--blue-300)" : "0 4px 0 var(--pink-300)",
          marginBottom: 14,
        }}
      >
        {blown ? <Sparkles size={30} /> : <Cake size={30} />}
      </motion.div>

      <h3 style={{ fontSize: "1.3rem", marginBottom: 8 }}>
        {blown ? "Yeayy! Make a wish yaa sayangku ✨" : "Tiup Lilin & Make a Wish 🎂"}
      </h3>
      <p style={{ color: "var(--text-muted)", fontSize: "0.96rem", marginBottom: 18 }}>
        Klik tombol di bawah buat dapetin doa kecil dari aku buat kam &amp; kita di taun 2027.
      </p>

      <button type="button" className="btn-primary" onClick={handleBlow}>
        <Sparkles size={18} />
        <span>{blown ? "Kirim Doa Lagi 💕" : "Tiup Lilin & Make a Wish"}</span>
      </button>
    </div>
  );
}
