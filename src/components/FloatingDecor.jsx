"use client";

const ITEMS = [
  { symbol: "💗", top: "8%", left: "5%", size: "1.4rem", dur: "6.5s", delay: "0s" },
  { symbol: "✨", top: "14%", left: "92%", size: "1.3rem", dur: "5.8s", delay: "0.8s" },
  { symbol: "💙", top: "28%", left: "88%", size: "1.2rem", dur: "7.2s", delay: "1.4s" },
  { symbol: "🌸", top: "42%", left: "3%", size: "1.5rem", dur: "6.9s", delay: "0.5s" },
  { symbol: "⭐", top: "62%", left: "94%", size: "1.15rem", dur: "5.4s", delay: "1.2s" },
  { symbol: "💕", top: "74%", left: "6%", size: "1.35rem", dur: "7.6s", delay: "0.3s" },
  { symbol: "🫧", top: "86%", left: "86%", size: "1.45rem", dur: "6.3s", delay: "1.1s" },
  { symbol: "❄️", top: "52%", left: "90%", size: "1.1rem", dur: "8s", delay: "0.9s" },
  { symbol: "💖", top: "92%", left: "16%", size: "1.1rem", dur: "6.8s", delay: "1.7s" },
];

export default function FloatingDecor() {
  return (
    <div className="floating-decor" aria-hidden="true">
      {ITEMS.map((item, idx) => (
        <span
          key={idx}
          className="floating-item"
          style={{
            top: item.top,
            left: item.left,
            fontSize: item.size,
            animationDuration: item.dur,
            animationDelay: item.delay,
          }}
        >
          {item.symbol}
        </span>
      ))}
    </div>
  );
}
