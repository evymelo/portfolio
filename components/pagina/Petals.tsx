"use client";

import { useEffect, useState } from "react";

interface Petal {
  left: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  tint: string;
}

const TINTS = ["#F4EEF1", "#E8E4E7", "#D3C7CB", "#BBABAE"];

export default function Petals({ count = 14 }: { count?: number }) {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setPetals(
      Array.from({ length: count }, () => ({
        left: Math.random() * 100,
        size: 8 + Math.random() * 10,
        duration: 14 + Math.random() * 14,
        delay: -Math.random() * 28,
        drift: (Math.random() - 0.5) * 220,
        tint: TINTS[Math.floor(Math.random() * TINTS.length)],
      })),
    );
  }, [count]);

  return (
    <div className="pg-petals" aria-hidden>
      {petals.map((p, i) => (
        <span
          key={i}
          style={
            {
              left: `${p.left}%`,
              width: p.size,
              height: p.size * 0.8,
              background: p.tint,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
              "--drift": `${p.drift}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
