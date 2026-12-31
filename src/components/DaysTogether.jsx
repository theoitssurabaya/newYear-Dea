"use client";
import { useSyncExternalStore } from "react";

const START_MS = new Date("2026-03-16T00:00:00+08:00").getTime();

function subscribe(callback) {
  const id = setInterval(callback, 60_000);
  return () => clearInterval(id);
}

function getSnapshot() {
  const diff = Date.now() - START_MS;
  return Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)));
}

function getServerSnapshot() {
  return null;
}

export default function DaysTogether() {
  const days = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <div className="days-together">
      <span>💗</span>
      <span>
        Sudah <strong>{days ?? "--"}</strong> hari bareng kam
      </span>
    </div>
  );
}
