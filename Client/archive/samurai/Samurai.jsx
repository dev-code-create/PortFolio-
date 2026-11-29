import { useEffect, useRef } from "react";

// Piecewise-linear keyframe interpolation (clamped).
function interp(t, ts, vs) {
  if (t <= ts[0]) return vs[0];
  for (let i = 1; i < ts.length; i++) {
    if (t <= ts[i]) {
      const k = (t - ts[i - 1]) / (ts[i] - ts[i - 1]);
      return vs[i - 1] + (vs[i] - vs[i - 1]) * k;
    }
  }
  return vs[vs.length - 1];
}

// Sword timeline (draw progress 0→1).
//  0 → .45  blade slides up out of the scabbard on his back
// .45 → .8  it sweeps over his head
// .8 → 1    settles into an overhead (jōdan) stance, edge glints
const T = [0, 0.45, 0.62, 0.8, 1];
const HX = [150, 242, 238, 170, 112]; // tsuba (hand-guard) position
const HY = [92, -51, -70, -75, -34];
const ANG = [123, 123, 165, 225, 262]; // blade direction, degrees

const SHOULDER_R = [160, 104];
const SHOULDER_L = [52, 104];
const BLADE_LEN = 172;

/**
 * Samurai seen from behind, katana carried on his back.
 * `draw` is a motion value in [0, 1] that drives the sword draw.
 */
export default function Samurai({ draw, className = "" }) {
  const blade = useRef(null);
  const hilt = useRef(null);
  const armR = useRef(null);
  const armL = useRef(null);
  const glint = useRef(null);
  const spark = useRef(null);

  useEffect(() => {
    if (!draw) return;
    const update = (d) => {
      const x = interp(d, T, HX);
      const y = interp(d, T, HY);
      const a = interp(d, T, ANG);
      const tf = `translate(${x} ${y}) rotate(${a})`;
      blade.current?.setAttribute("transform", tf);
      hilt.current?.setAttribute("transform", tf);

      // Hands sit on the grip, which runs opposite the blade.
      const c = Math.cos((a * Math.PI) / 180);
      const s = Math.sin((a * Math.PI) / 180);
      const rh = [x - 9 * c, y - 9 * s];
      const lh = [x - 27 * c, y - 27 * s];
      if (armR.current) {
        armR.current.setAttribute("d", `M${SHOULDER_R[0]} ${SHOULDER_R[1]} L${rh[0]} ${rh[1]}`);
        armR.current.style.opacity = interp(d, [0.38, 0.5], [0, 1]);
      }
      if (armL.current) {
        armL.current.setAttribute("d", `M${SHOULDER_L[0]} ${SHOULDER_L[1]} L${lh[0]} ${lh[1]}`);
        armL.current.style.opacity = interp(d, [0.7, 0.82], [0, 1]);
      }
      if (glint.current) {
        glint.current.setAttribute("cx", interp(d, [0.84, 1], [10, BLADE_LEN - 10]));
        glint.current.style.opacity = interp(d, [0.84, 0.88, 0.96, 1], [0, 1, 1, 0]);
      }
      if (spark.current) {
        const k = interp(d, [0.92, 0.97, 1], [0, 1.4, 1]);
        spark.current.setAttribute("transform", `translate(${BLADE_LEN} 0) scale(${k})`);
        spark.current.style.opacity = interp(d, [0.92, 0.96, 1], [0, 1, 0.75]);
      }
    };
    update(draw.get());
    return draw.on("change", update);
  }, [draw]);

  return (
    <svg viewBox="0 0 260 470" overflow="visible" className={className} aria-hidden>
      <defs>
        <linearGradient id="steel" x1="0" y1="-1" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".5" stopColor="#d9d4ca" />
          <stop offset="1" stopColor="#9a958c" />
        </linearGradient>
      </defs>

      {/* hachimaki ribbon */}
      <path className="flutter" d="M118 52 C150 44 175 60 205 48 C190 62 168 66 150 70 C175 72 192 84 214 80 C190 94 160 84 120 64 Z" fill="#c8371d" />
      {/* topknot + head */}
      <ellipse cx="106" cy="22" rx="9" ry="12" fill="#16130f" />
      <circle cx="106" cy="52" r="24" fill="#16130f" />
      {/* body: kataginu shoulders + hakama */}
      <path
        d="M92 74 L120 74 L127 92 L176 100 L164 118 L136 121 L134 206 L160 268 L180 400 L116 400 L106 306 L96 400 L32 400 L52 268 L78 206 L76 121 L48 118 L36 100 L85 92 Z"
        fill="#16130f"
      />
      <rect x="76" y="198" width="60" height="9" rx="2" fill="#c8371d" />

      {/* blade — sits under the scabbard so it's hidden while sheathed */}
      <g ref={blade} transform="translate(150 92) rotate(123)">
        <path d={`M0 -3 Q95 -8 ${BLADE_LEN} -2 Q95 -1 0 3 Z`} fill="url(#steel)" />
        <ellipse ref={glint} cx="10" cy="-2" rx="14" ry="2.2" fill="#fff" style={{ opacity: 0, filter: "blur(.6px)" }} />
        <path
          ref={spark}
          d="M0 -14 L2.5 -2.5 L14 0 L2.5 2.5 L0 14 L-2.5 2.5 L-14 0 L-2.5 -2.5 Z"
          fill="#fff7e0"
          transform={`translate(${BLADE_LEN} 0) scale(0)`}
          style={{ opacity: 0 }}
        />
      </g>

      {/* scabbard on his back (hip → right shoulder) */}
      <line x1="57" y1="236" x2="150" y2="92" stroke="#2b221b" strokeWidth="11" strokeLinecap="round" />
      <line x1="138" y1="112" x2="146" y2="99" stroke="#d9a441" strokeWidth="12" />
      <path d="M140 108 C120 120 112 140 124 160" stroke="#c8371d" strokeWidth="3" fill="none" strokeLinecap="round" />

      {/* arms rise to grip the hilt */}
      <path ref={armR} d="M160 104 L160 104" stroke="#16130f" strokeWidth="17" strokeLinecap="round" style={{ opacity: 0 }} />
      <path ref={armL} d="M52 104 L52 104" stroke="#16130f" strokeWidth="17" strokeLinecap="round" style={{ opacity: 0 }} />

      {/* hilt: tsuba + wrapped grip + pommel */}
      <g ref={hilt} transform="translate(150 92) rotate(123)">
        <rect x="-38" y="-3.6" width="36" height="7.2" rx="2" fill="#2b221b" />
        {[-32, -24, -16, -8].map((x) => (
          <path key={x} d={`M${x} -3.6 L${x + 4} 0 L${x} 3.6 L${x - 4} 0 Z`} fill="#d9a441" opacity=".8" />
        ))}
        <rect x="-41" y="-4" width="4" height="8" rx="1" fill="#d9a441" />
        <ellipse cx="0" cy="0" rx="3.5" ry="10" fill="#d9a441" />
      </g>

      {/* rock */}
      <path d="M0 470 L10 418 C30 396 70 398 100 402 C140 392 200 396 236 414 L256 470 Z" fill="#0e0c09" />
    </svg>
  );
}
