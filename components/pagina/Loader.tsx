"use client";

import { useEffect, useRef, useState } from "react";
import { Sakura } from "./Sakura";

const DURATION_MS = 2600;

export default function Loader({ onLeave, onDone }: { onLeave: () => void; onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;
  const onLeaveRef = useRef(onLeave);
  onLeaveRef.current = onLeave;

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduced ? 500 : DURATION_MS;
    const start = performance.now();
    let fontsReady = !document.fonts?.ready;
    document.fonts?.ready.then(() => (fontsReady = true));
    const fallback = setTimeout(() => (fontsReady = true), duration + 1500);

    let raf = 0;
    let exitTimer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const t = Math.min(1, (performance.now() - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const value = Math.round(eased * 100);
      setProgress(fontsReady ? value : Math.min(value, 99));
      if (t < 1 || !fontsReady) {
        raf = requestAnimationFrame(tick);
      } else {
        setLeaving(true);
        onLeaveRef.current();
        exitTimer = setTimeout(() => onDoneRef.current(), reduced ? 50 : 1000);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(fallback);
      clearTimeout(exitTimer);
    };
  }, []);

  return (
    <div
      className={`pg-loader ${leaving ? "is-leaving" : ""}`}
      role="status"
      aria-live="polite"
      aria-label={`Carregando portfólio, ${progress}%`}
    >
      <div className="pg-loader__inner">
        <Sakura className="pg-loader__flower" animated />
        <p className="pg-loader__name font-serif">Evelyn Melo</p>
        <p className="pg-loader__hint">florescendo ideias…</p>
        <div className="pg-loader__bar" aria-hidden>
          <span style={{ transform: `scaleX(${progress / 100})` }} />
        </div>
        <p className="pg-loader__count tabular-nums" aria-hidden>
          {String(progress).padStart(3, "0")}
        </p>
      </div>
    </div>
  );
}
