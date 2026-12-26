"use client";

import { useEffect, useRef, useState } from "react";
import { PROFILE } from "@/lib/portfolio-data";

type Side = "top" | "bottom" | "column";
type Align = "start" | "center" | "end";

interface Point {
  x: number;
  y: number;
  side: Side;
  align?: Align;
}

const STARS = [
  { label: "Onde estou", value: PROFILE.location },
  { label: "Formação", value: PROFILE.education },
  { label: "Foco", value: PROFILE.focus },
  { label: "Desde 2025", value: "Show Tecnologia" },
  { label: "Do código ao pixel", value: "Full stack & UI/UX" },
  { label: "O que me encanta", value: "LLMs, RAG & agentes" },
];

const EDGES: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [2, 4],
];

const LAYOUTS = {
  wide: {
    w: 1000,
    h: 560,
    points: [
      { x: 90, y: 400, side: "bottom", align: "start" },
      { x: 260, y: 170, side: "top" },
      { x: 440, y: 350, side: "bottom" },
      { x: 610, y: 130, side: "top" },
      { x: 770, y: 330, side: "bottom" },
      { x: 910, y: 150, side: "top", align: "end" },
    ] as Point[],
  },
  narrow: {
    w: 400,
    h: 820,
    points: [
      { x: 44, y: 60, side: "column" },
      { x: 136, y: 200, side: "column" },
      { x: 44, y: 340, side: "column" },
      { x: 136, y: 480, side: "column" },
      { x: 44, y: 620, side: "column" },
      { x: 136, y: 760, side: "column" },
    ] as Point[],
  },
};

const TOTAL_STEPS = EDGES.length + 0.4;

const GLINT = "M12 0 C13 8.5 15.5 11 24 12 C15.5 13 13 15.5 12 24 C11 15.5 8.5 13 0 12 C8.5 11 11 8.5 12 0 Z";

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

const edgeStart = (a: number, b: number) => (b === a + 1 ? a : EDGES.length - 1);

export default function Constellation() {
  const ref = useRef<HTMLDivElement>(null);
  const [narrow, setNarrow] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const mq = matchMedia("(max-width: 639px)");
    const update = () => setNarrow(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.8;
      const end = vh * 0.92 - rect.height;
      const progress = clamp01((start - rect.top) / (start - end));
      setStep(progress * TOTAL_STEPS);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const layout = narrow ? LAYOUTS.narrow : LAYOUTS.wide;
  const isOn = (i: number) => (i === 0 ? step > 0.05 : step >= i);

  return (
    <div ref={ref} className="pg-sky">
      <div className="pg-const" style={{ aspectRatio: `${layout.w} / ${layout.h}` }}>
        <svg
          className="pg-const__lines"
          viewBox={`0 0 ${layout.w} ${layout.h}`}
          preserveAspectRatio="none"
          aria-hidden
        >
          {EDGES.map(([a, b]) => {
            const p = layout.points[a];
            const q = layout.points[b];
            const drawn = clamp01(step - edgeStart(a, b));
            return (
              <g key={`${a}-${b}`}>
                <line x1={p.x} y1={p.y} x2={q.x} y2={q.y} className="pg-const__track" />
                <line
                  x1={p.x}
                  y1={p.y}
                  x2={q.x}
                  y2={q.y}
                  pathLength={1}
                  className="pg-const__line"
                  style={{ strokeDashoffset: 1 - drawn }}
                />
              </g>
            );
          })}
        </svg>

        <ul>
          {STARS.map((star, i) => {
            const p = layout.points[i];
            return (
              <li
                key={star.label}
                className={`pg-star pg-star--${p.side} pg-star--${p.align ?? "center"} ${isOn(i) ? "is-on" : ""}`}
                style={
                  {
                    left: `${(p.x / layout.w) * 100}%`,
                    top: `${(p.y / layout.h) * 100}%`,
                    "--x": (p.x / layout.w) * 100,
                    "--tw": `${(i * 0.37) % 1.6}s`,
                  } as React.CSSProperties
                }
              >
                <span className="pg-star__glow" aria-hidden />
                <svg viewBox="0 0 24 24" className="pg-star__glint" aria-hidden>
                  <path d={GLINT} />
                </svg>
                <svg viewBox="0 0 24 24" className="pg-star__glint pg-star__glint--small" aria-hidden>
                  <path d={GLINT} />
                </svg>
                <span className="pg-star__text">
                  <small>{star.label}</small>
                  <span className="font-serif">{star.value}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
