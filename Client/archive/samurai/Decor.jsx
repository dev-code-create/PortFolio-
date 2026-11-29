import { useMemo } from "react";

// Falling sakura petals (pure CSS animation, deterministic positions).
export function Petals({ count = 24, className = "" }) {
  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const size = 8 + ((i * 7) % 9);
        return {
          id: i,
          style: {
            left: `${(i * 37.3) % 100}%`,
            width: size,
            height: size * 0.8,
            "--dur": `${9 + ((i * 3) % 8)}s`,
            "--delay": `${-((i * 1.7) % 14)}s`,
            "--drift": `${-60 - ((i * 23) % 140)}px`,
            "--spin": `${360 + ((i * 47) % 540)}deg`,
            opacity: 0.6 + ((i * 13) % 40) / 100,
          },
        };
      }),
    [count]
  );
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {petals.map((p) => (
        <span key={p.id} className="petal" style={p.style} />
      ))}
    </div>
  );
}

// Five-petal cherry blossom.
export function Blossom({ cx = 0, cy = 0, r = 10, fill = "#f4b6c2", center = "#c8371d" }) {
  return (
    <g transform={`translate(${cx} ${cy})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="0" cy={-r * 0.55} rx={r * 0.42} ry={r * 0.6} fill={fill} transform={`rotate(${a})`} />
      ))}
      <circle r={r * 0.18} fill={center} />
    </g>
  );
}

// Torii gate.
export function Torii({ className = "" }) {
  return (
    <svg viewBox="0 0 240 220" className={className} aria-hidden>
      <path d="M0 22 Q120 4 240 22 L234 38 Q120 24 6 38 Z" fill="#c8371d" />
      <rect x="14" y="38" width="212" height="8" fill="#16130f" />
      <rect x="22" y="66" width="196" height="13" fill="#c8371d" />
      <rect x="112" y="46" width="16" height="20" fill="#c8371d" />
      <path d="M44 38 L60 38 L64 220 L40 220 Z" fill="#c8371d" />
      <path d="M180 38 L196 38 L200 220 L176 220 Z" fill="#c8371d" />
    </svg>
  );
}

// Hanko-style seal stamp with a kanji.
export function Hanko({ children, className = "" }) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-[6px] border-2 border-shu font-serif font-extrabold text-shu ${className}`}
      style={{ boxShadow: "inset 0 0 0 3px rgba(200,55,29,.15)" }}
    >
      {children}
    </span>
  );
}
