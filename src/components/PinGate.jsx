"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Delete, Heart, HelpCircle, Lock, Unlock, VolumeX } from "lucide-react";
import ConfettiRain from "@/components/ConfettiRain";

const CORRECT_PIN = "1603";

const WRONG_MESSAGES = [
  "Eitss salah hehe, coba tebak lagi dong 🥺",
  "Hayooo coba inget lagi sayangku 💗",
  "Bukan itu cantikku, coba lagi yaa 😆",
  "Ayo fokus dulu sayangku hehe 🌷",
];

const KEYPAD = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "C", "0", "DEL"];

const PROGRESS_MESSAGES = {
  1: "lanjut yaa",
  2: "udah setengah",
  3: "satu lagi nih",
};

export default function PinGate({ children }) {
  const [unlocked, setUnlocked] = useState(false);
  const [unlocking, setUnlocking] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [pin, setPin] = useState("");
  const [wrongCount, setWrongCount] = useState(0);
  const [isWrong, setIsWrong] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [shakeKey, setShakeKey] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [muted, setMuted] = useState(false);

  const audioRef = useRef(null);
  const pinRef = useRef("");
  const wrongCountRef = useRef(0);
  const verifyTimerRef = useRef(null);
  const resetTimerRef = useRef(null);
  const unlockTimerRef = useRef(null);
  const confettiTimerRef = useRef(null);
  const fadeTimerRef = useRef(null);

  const clearFade = () => {
    if (fadeTimerRef.current !== null) {
      clearInterval(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
  };

  const clearTimer = (ref) => {
    if (ref.current !== null) {
      clearTimeout(ref.current);
      ref.current = null;
    }
  };

  useEffect(() => {
    ["/images/gambar-dea/benar.png", "/images/gambar-dea/salah.png"].forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });
  }, []);

  useEffect(() => {
    return () => {
      clearTimer(verifyTimerRef);
      clearTimer(resetTimerRef);
      clearTimer(unlockTimerRef);
      clearTimer(confettiTimerRef);
      clearFade();
    };
  }, []);

  const verifyPin = useCallback((candidate) => {
    clearTimer(verifyTimerRef);
    clearTimer(resetTimerRef);

    if (candidate === CORRECT_PIN) {
      setErrorMsg("");
      setIsWrong(false);
      setUnlocking(true);
      setShowConfetti(true);

      if (audioRef.current) {
        const audio = audioRef.current;
        clearFade();
        audio.volume = 0;
        audio.muted = false;
        audio.play().catch(() => {});
        setMuted(false);

        const targetVolume = 0.45;
        const step = 0.025;
        fadeTimerRef.current = setInterval(() => {
          const next = Math.min(targetVolume, audio.volume + step);
          audio.volume = next;
          if (next >= targetVolume) clearFade();
        }, 110);
      }

      unlockTimerRef.current = setTimeout(() => {
        setUnlocked(true);
        unlockTimerRef.current = null;
      }, 1600);

      confettiTimerRef.current = setTimeout(() => {
        setShowConfetti(false);
        confettiTimerRef.current = null;
      }, 4200);
    } else {
      const idx = wrongCountRef.current;
      wrongCountRef.current = idx + 1;
      setWrongCount(idx + 1);
      setErrorMsg(WRONG_MESSAGES[idx % WRONG_MESSAGES.length]);
      setIsWrong(true);
      setShakeKey((k) => k + 1);

      resetTimerRef.current = setTimeout(() => {
        pinRef.current = "";
        setPin("");
        setIsWrong(false);
        setErrorMsg("");
        resetTimerRef.current = null;
      }, 1500);
    }
  }, []);

  const handlePress = useCallback(
    (key) => {
      if (unlocking) return;

      // Cancel any pending wrong-reset timer so it never wipes new input
      if (isWrong && key !== "C" && key !== "DEL") {
        clearTimer(resetTimerRef);
        clearTimer(verifyTimerRef);
        setIsWrong(false);
        setErrorMsg("");
        pinRef.current = key;
        setPin(key);
        return;
      }

      if (key === "C") {
        clearTimer(verifyTimerRef);
        clearTimer(resetTimerRef);
        pinRef.current = "";
        setPin("");
        setIsWrong(false);
        setErrorMsg("");
        return;
      }

      if (key === "DEL") {
        clearTimer(verifyTimerRef);
        clearTimer(resetTimerRef);
        const next = pinRef.current.slice(0, -1);
        pinRef.current = next;
        setPin(next);
        setIsWrong(false);
        setErrorMsg("");
        return;
      }

      if (pinRef.current.length >= 4) return;

      const next = pinRef.current + key;
      pinRef.current = next;
      setPin(next);
      setErrorMsg("");

      if (next.length === 4) {
        clearTimer(verifyTimerRef);
        verifyTimerRef.current = setTimeout(() => {
          verifyTimerRef.current = null;
          verifyPin(next);
        }, 120);
      }
    },
    [unlocking, isWrong, verifyPin]
  );

  useEffect(() => {
    const onVideoState = (e) => {
      const audio = audioRef.current;
      if (!audio) return;
      if (e.detail?.open) {
        audio.pause();
      } else if (unlocked && !muted) {
        audio.play().catch(() => {});
      }
    };
    window.addEventListener("dea-video-state", onVideoState);
    return () => window.removeEventListener("dea-video-state", onVideoState);
  }, [unlocked, muted]);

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

  const handleRelock = () => {
    clearTimer(verifyTimerRef);
    clearTimer(resetTimerRef);
    clearTimer(unlockTimerRef);
    clearTimer(confettiTimerRef);
    clearFade();
    pinRef.current = "";
    setUnlocking(false);
    setUnlocked(false);
    setPin("");
    setErrorMsg("");
    setIsWrong(false);
    setShowConfetti(false);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (window.lenis) window.lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  };

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (muted || audio.paused) {
      audio.muted = false;
      audio.play().catch(() => {});
      setMuted(false);
    } else {
      audio.muted = true;
      setMuted(true);
    }
  };

  return (
    <>
      <audio ref={audioRef} src="/audio/bgm.mp3" loop preload="auto" />
      <ConfettiRain active={showConfetti} />
      {unlocked && (
        <div className="floating-controls">
          <motion.button
            type="button"
            className="relock-btn"
            aria-label="Kunci ulang PIN"
            title="Kunci ulang"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 0.85, scale: 1 }}
            whileHover={{ opacity: 1, scale: 1.1, rotate: -6 }}
            whileTap={{ scale: 0.92 }}
            onClick={handleRelock}
          >
            <Lock size={16} />
          </motion.button>
          <motion.button
            type="button"
            className={`audio-btn${muted ? " muted" : ""}`}
            aria-label={muted ? "Nyalakan musik" : "Bisukan musik"}
            title={muted ? "Nyalakan musik" : "Bisukan musik"}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 0.85, scale: 1 }}
            whileHover={{ opacity: 1, scale: 1.1, rotate: 6 }}
            whileTap={{ scale: 0.92 }}
            onClick={toggleAudio}
          >
            {muted ? (
              <VolumeX size={16} />
            ) : (
              <span className="eq-bars" aria-hidden="true">
                <span className="eq-bar" />
                <span className="eq-bar" />
                <span className="eq-bar" />
              </span>
            )}
          </motion.button>
        </div>
      )}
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
              <div className="pin-avatar-wrap">
                <motion.div
                  className={`pin-avatar${unlocking ? " unlocked" : isWrong ? " wrong" : ""}`}
                  animate={
                    unlocking
                      ? { scale: [1, 1.12, 1.04], rotate: [0, -6, 6, 0] }
                      : isWrong
                        ? { scale: [1, 0.92, 1], rotate: [-8, 8, -5, 0] }
                        : { y: [0, -4, 0], rotate: [-2, 2, -2] }
                  }
                  transition={
                    unlocking || isWrong
                      ? { duration: 0.45 }
                      : {
                          y: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                          rotate: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                        }
                  }
                >
                  <Image
                    src={
                      unlocking
                        ? "/images/gambar-dea/benar.png"
                        : isWrong
                          ? "/images/gambar-dea/salah.png"
                          : "/images/gambar-dea/pin.png"
                    }
                    alt="Dea cantik"
                    fill
                    sizes="92px"
                    priority
                    className="pin-avatar-img"
                    style={{
                      objectPosition: unlocking
                        ? "center 44%"
                        : isWrong
                          ? "center 54%"
                          : "center 56%",
                    }}
                  />
                </motion.div>

                <motion.span
                  className={`pin-lock-mini${unlocking ? " unlocked" : isWrong ? " wrong" : ""}`}
                  animate={
                    unlocking
                      ? { scale: [1, 1.3, 1], rotate: [0, -12, 12, 0] }
                      : isWrong
                        ? { scale: [1, 1.25, 1] }
                        : { scale: 1 }
                  }
                  transition={{ duration: 0.35 }}
                >
                  {isWrong ? (
                    <span aria-hidden="true" style={{ fontSize: "1rem", lineHeight: 1 }}>🥺</span>
                  ) : unlocking ? (
                    <Unlock size={15} />
                  ) : (
                    <Lock size={15} />
                  )}
                </motion.span>
              </div>

              <span className="pin-sticker left" aria-hidden="true">💗</span>
              <span className="pin-sticker right" aria-hidden="true">✨</span>

              <h1 className="pin-title">hmm apa yaaa</h1>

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
                      Yeayy bener! Bentar yaa sayangku 💗
                    </motion.p>
                  ) : PROGRESS_MESSAGES[pin.length] ? (
                    <motion.p
                      key={`prog-${pin.length}`}
                      className="pin-progress-msg"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                    >
                      {PROGRESS_MESSAGES[pin.length]}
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

              <AnimatePresence initial={false}>
                {wrongCount >= 5 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.85, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.85 }}
                    transition={{ type: "spring", stiffness: 280, damping: 20 }}
                  >
                    <button
                      type="button"
                      className="pin-hint-btn"
                      onClick={() => setShowHint((h) => !h)}
                    >
                      <HelpCircle size={16} />
                      <span>{showHint ? "Tutup hint" : "Nyerah? Liat hint"}</span>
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
                          Coba tanya pacar kam yang ganteng itu deh hehe 🥺💗
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
