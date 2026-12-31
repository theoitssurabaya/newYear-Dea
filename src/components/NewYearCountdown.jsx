"use client";
import { useEffect, useRef, useState } from "react";
import { Sparkles } from "lucide-react";
import ConfettiRain from "@/components/ConfettiRain";

const TARGET_MS = new Date("2027-01-01T00:00:00+08:00").getTime();

function computeLeft() {
  const diff = TARGET_MS - Date.now();
  if (diff <= 0) {
    return { done: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { done: false, days, hours, minutes, seconds };
}

export default function NewYearCountdown() {
  const [left, setLeft] = useState(null);
  const [celebrate, setCelebrate] = useState(false);
  const firedRef = useRef(false);

  useEffect(() => {
    const update = () => {
      const next = computeLeft();
      setLeft(next);
      if (next.done && !firedRef.current) {
        firedRef.current = true;
        setCelebrate(true);
        setTimeout(() => setCelebrate(false), 4500);
      }
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  if (!left) {
    return (
      <div className="countdown-wrap">
        <div className="countdown-grid">
          {["Hari", "Jam", "Menit", "Detik"].map((unit) => (
            <div key={unit} className="countdown-box">
              <span className="countdown-num">--</span>
              <span className="countdown-unit">{unit}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (left.done) {
    return (
      <>
        <ConfettiRain active={celebrate} />
        <div className="countdown-wrap">
          <span className="pastel-badge" style={{ marginBottom: 10 }}>
            🎉 Selamat Tahun Baru 2027!
          </span>
          <p className="countdown-label" style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 6, marginBottom: 4 }}>
            <Sparkles size={16} />
            <span>Happy New Year 2027, Sayangku Dea! 🎆❤️</span>
            <Sparkles size={16} />
          </p>
          <p style={{ fontSize: "0.94rem", color: "var(--text-muted)" }}>
            Semoga tahun baru ini penuh berkah, senyum, dan kita makin deket sama Tuhan bareng-bareng yaa.
          </p>
        </div>
      </>
    );
  }

  const units = [
    { label: "Hari", value: left.days },
    { label: "Jam", value: left.hours },
    { label: "Menit", value: left.minutes },
    { label: "Detik", value: left.seconds },
  ];

  return (
    <div className="countdown-wrap">
      <div className="countdown-grid">
        {units.map((u) => (
          <div key={u.label} className="countdown-box">
            <span className="countdown-num">{String(u.value).padStart(2, "0")}</span>
            <span className="countdown-unit">{u.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
