"use client";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Delete, Heart, HelpCircle, Lock, Unlock } from "lucide-react";

const CORRECT_PIN = "1603";

const WRONG_MESSAGES = [
  "Eitss salah hehe, masa lupa tanggal jadian kita 🥺",
  "Hayooo coba inget-inget lagi sayangku 💗",
  "Bukan yang itu cantikku, dikit lagi bener kok 😆",
  "Klik tombol hint di bawah kalau lupa yaa hehe 🌷",
];

const KEYPAD = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "C", "0", "DEL"];

export default function PinGate({ children }) {
  const [unlocked, setUnlocked] = useState(false);
  const [unlocking, setUnlocking] = useState(false);
  const [pin, setPin] = useState("");
  const [wrongCount, setWrongCount] = useState(0);
  const [errorMsg, setErrorMsg] = useState("");
  const [shakeKey, setShakeKey] = useState(0);
  const [showHint, setShowHint] = useState(false);

  const verifyPin = useCallback(
    (nextPin) => {
      if (nextPin === CORRECT_PIN) {
        setErrorMsg("");
        setUnlocking(true);
        setTimeout(() => {
          setUnlocked(true);
        }, 550);
      } else {
        setWrongCount((c) => {
          setErrorMsg(WRONG_MESSAGES[c % WRONG_MESSAGES.length]);
          return c + 1;
        });
        setShakeKey((k) => k + 1);
        setTimeout(() => setPin(""), 320);
      }
    },
    []
  );

  const handlePress = useCallback(
    (key) => {
      if (unlocking) return;
      if (key === "C") {
        setPin("");
        setErrorMsg("");
        return;
      }
      if (key === "DEL") {
        setPin((p) => p.slice(0, -1));
        setErrorMsg("");
        return;
      }
      setPin((prev) => {
        if (prev.length >= 4) return prev;
        const next = prev + key;
        if (next.length === 4) {
          setTimeout(() => verifyPin(next), 120);
        }
        return next;
      });
    },
    [unlocking, verifyPin]
  );

  useEffect(() => {
    if (unlocked || unlocking) return;
    const onKeyDown = (e) => {
      if (e.key >= "0" && e.key <= "9") handlePress(e.key);
      if (e.key === "Backspace") handlePress("DEL");
      if (e.key === "Escape") handlePress("C");
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [unlocked, unlocking, handlePress]);

  return (
    <>
      <div
        aria-hidden={!unlocked}
        style={unlocked ? undefined : { visibility: "hidden", height: 0, overflow: "hidden" }}
      >
        {children}
      </div>

      <AnimatePresence>
        {!unlocked && (
          <motion.div
            className="pin-overlay"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.38, ease: "easeOut" }}
          >
            <motion.div
              key={shakeKey}
              className="pin-card"
              initial={shakeKey > 0 ? { x: 0 } : { opacity: 0, y: 24, scale: 0.94 }}
              animate={
                shakeKey > 0
                  ? { x: [0, -12, 12, -8, 8, 0] }
                  : { opacity: 1, y: 0, scale: 1 }
              }
              transition={
                shakeKey > 0
                  ? { duration: 0.4 }
                  : { type: "spring", stiffness: 210, damping: 20 }
              }
            >
              <motion.div
                className={`pin-lock-badge${unlocking ? " unlocked" : ""}`}
                animate={
                  unlocking
                    ? { scale: [1, 1.25, 1], rotate: [0, -14, 14, 0] }
                    : { y: [0, -4, 0], rotate: [-4, 4, -4] }
                }
                transition={
                  unlocking
                    ? { duration: 0.45 }
                    : { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
                }
              >
                {unlocking ? <Unlock size={28} /> : <Lock size={28} />}
              </motion.div>

              <span className="pin-sticker left" aria-hidden="true">💗</span>
              <span className="pin-sticker right" aria-hidden="true">✨</span>

              <h1 className="pin-title">Masukin Kode Rahasia</h1>
              <p className="pin-subtitle">cuma buat Dea ku yang cantik</p>

              <div className="pin-dots" aria-label={`PIN terisi ${pin.length} dari 4`}>
                {[0, 1, 2, 3].map((idx) => (
                  <motion.span
                    key={idx}
                    className={`pin-dot${idx < pin.length ? " filled" : ""}${
                      unlocking ? " success" : ""
                    }`}
                    animate={idx < pin.length ? { scale: [1, 1.32, 1] } : { scale: 1 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Heart size={15} fill={idx < pin.length ? "currentColor" : "none"} />
                  </motion.span>
                ))}
              </div>

              <div className="pin-feedback">
                <AnimatePresence mode="wait">
                  {errorMsg ? (
                    <motion.p
                      key={`err-${wrongCount}`}
                      className="pin-error"
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                    >
                      {errorMsg}
                    </motion.p>
                  ) : unlocking ? (
                    <motion.p
                      key="ok"
                      className="pin-success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                    >
                      Yeayy bener! Membuka halaman buat kam...
                    </motion.p>
                  ) : null}
                </AnimatePresence>
              </div>

              <div className="pin-keypad">
                {KEYPAD.map((key, idx) => {
                  const isAction = key === "C" || key === "DEL";
                  const isPink = !isAction && idx % 2 === 1;
                  return (
                    <motion.button
                      key={key}
                      type="button"
                      className={`pin-key${isAction ? " action" : isPink ? " pink" : ""}`}
                      whileHover={{ scale: 1.08, rotate: idx % 2 === 0 ? -4 : 4 }}
                      whileTap={{ scale: 0.9, y: 3 }}
                      transition={{ type: "spring", stiffness: 360, damping: 18 }}
                      onClick={() => handlePress(key)}
                      aria-label={key === "DEL" ? "Hapus" : key === "C" ? "Reset" : key}
                    >
                      {key === "DEL" ? <Delete size={20} /> : key}
                    </motion.button>
                  );
                })}
              </div>

              <button
                type="button"
                className="pin-hint-btn"
                onClick={() => setShowHint((h) => !h)}
              >
                <HelpCircle size={16} />
                <span>{showHint ? "Tutup hint" : "Lupa? Liat hint"}</span>
              </button>

              <AnimatePresence initial={false}>
                {showHint && (
                  <motion.p
                    className="pin-hint-text"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2 }}
                  >
                    Tanggal dan bulan kita jadian yaa (DDMM) hehe 🌷
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
