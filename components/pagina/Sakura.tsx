const PETAL =
  "M0 -4 C -13 -12, -19 -30, -9 -43 L 0 -37 L 9 -43 C 19 -30, 13 -12, 0 -4 Z";

export function Sakura({
  className,
  animated = false,
}: {
  className?: string;
  animated?: boolean;
}) {
  return (
    <svg
      viewBox="-50 -50 100 100"
      className={`${className ?? ""} ${animated ? "pg-sakura--animated" : ""}`}
      aria-hidden
    >
      <defs>
        <linearGradient id="pg-petal" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#BBABAE" />
          <stop offset="100%" stopColor="#F4EEF1" />
        </linearGradient>
      </defs>
      <g className="pg-sakura__spin">
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i} transform={`rotate(${i * 72})`}>
            <path
              d={PETAL}
              fill="url(#pg-petal)"
              stroke="#9A8A89"
              strokeWidth="0.8"
              className="pg-sakura__petal"
              style={{ animationDelay: `${i * 0.14}s` }}
            />
          </g>
        ))}
        {[0, 1, 2, 3, 4].map((i) => (
          <circle
            key={`s${i}`}
            cx={Math.sin((i * 72 * Math.PI) / 180) * 7}
            cy={-Math.cos((i * 72 * Math.PI) / 180) * 7}
            r="1.6"
            fill="#5C534A"
            className="pg-sakura__stamen"
          />
        ))}
        <circle r="3.2" fill="#9A8A89" className="pg-sakura__stamen" />
      </g>
    </svg>
  );
}
