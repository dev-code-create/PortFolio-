import { useEffect, useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { Petals, Blossom, Torii } from "../sections/Decor";
import Samurai from "../sections/Samurai";

const ease = [0.22, 1, 0.36, 1];

// One parallax plane: drifts with scroll and with the pointer, by `depth`.
function Layer({ progress, mx, my, depth, scroll, className = "", children }) {
  const sy = useTransform(progress, [0, 1], [0, scroll]);
  const px = useTransform(mx, (v) => v * depth);
  const py = useTransform(my, (v) => v * depth * 0.5);
  const y = useTransform([sy, py], ([a, b]) => a + b);
  return (
    <motion.div style={{ x: px, y }} className={`absolute ${className}`}>
      {children}
    </motion.div>
  );
}

const stars = Array.from({ length: 50 }, (_, i) => ({
  x: (i * 137.5) % 1440,
  y: (i * 61.8) % 380,
  r: 0.7 + ((i * 7) % 10) / 9,
  d: (i % 9) * 0.4,
}));

function Pagoda({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`} fill="#1d1420">
      <rect x="-2" y="-150" width="4" height="34" />
      {[0, 1, 2, 3, 4].map((i) => {
        const w = 74 - i * 11;
        const ty = -i * 24;
        return (
          <g key={i}>
            <rect x={-w * 0.3} y={ty - 14} width={w * 0.6} height="14" />
            <path d={`M${-w / 2 - 8} ${ty - 12} Q0 ${ty - 26} ${w / 2 + 8} ${ty - 12} L${w / 2 - 4} ${ty - 20} Q0 ${ty - 30} ${-w / 2 + 4} ${ty - 20} Z`} />
          </g>
        );
      })}
    </g>
  );
}

export default function LandingPage() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 26 });

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 50, damping: 18 });
  const my = useSpring(rawY, { stiffness: 50, damping: 18 });

  useEffect(() => {
    const onMove = (e) => {
      rawX.set((e.clientX / window.innerWidth - 0.5) * 2);
      rawY.set((e.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [rawX, rawY]);

  // The section is tall so the scene stays pinned while the sword is drawn.
  const textY = useTransform(p, [0, 0.3], [0, -200]);
  const fade = useTransform(p, [0, 0.2], [1, 0]);
  const draw = useTransform(p, [0.08, 0.5], [0, 1]);
  const battoOpacity = useTransform(draw, [0.85, 1], [0, 1]);
  const battoY = useTransform(draw, [0.85, 1], [40, 0]);
  const svgProps = { viewBox: "0 0 1440 900", preserveAspectRatio: "xMidYMax slice", className: "h-full w-full" };

  return (
    <section
      id="top"
      ref={ref}
      className="relative h-[260vh] bg-gradient-to-b from-[#120f1e] via-[#3b1d3a] to-[#d9613a]"
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* stars */}
        <Layer progress={p} mx={mx} my={my} depth={4} scroll={30} className="-inset-[4%]">
          <svg {...svgProps}>
            {stars.map((s, i) => (
              <circle key={i} className="star" cx={s.x} cy={s.y} r={s.r} fill="#f1e7d3" style={{ animationDelay: `${s.d}s` }} />
            ))}
          </svg>
        </Layer>

        {/* sun sinks as you scroll */}
        <Layer progress={p} mx={mx} my={my} depth={8} scroll={340} className="-inset-[4%]">
          <svg {...svgProps}>
            <defs>
              <radialGradient id="glow">
                <stop offset="55%" stopColor="#e2552c" stopOpacity=".55" />
                <stop offset="100%" stopColor="#e2552c" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="720" cy="390" r="300" fill="url(#glow)" />
            <circle cx="720" cy="390" r="175" fill="#c8371d" />
          </svg>
        </Layer>

        {/* Mt. Fuji */}
        <Layer progress={p} mx={mx} my={my} depth={14} scroll={70} className="-inset-[4%]">
          <svg {...svgProps}>
            <defs>
              <linearGradient id="fuji" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#4a2a4a" />
                <stop offset="1" stopColor="#2e1b30" />
              </linearGradient>
              <linearGradient id="mist" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#f1e7d3" stopOpacity="0" />
                <stop offset=".5" stopColor="#f1e7d3" stopOpacity=".16" />
                <stop offset="1" stopColor="#f1e7d3" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M0 900 L0 650 Q300 610 520 520 L640 360 Q720 330 800 360 L920 520 Q1140 610 1440 650 L1440 900 Z" fill="url(#fuji)" />
            <path d="M640 360 Q720 330 800 360 L845 420 L815 405 L790 428 L765 404 L740 432 L712 404 L686 426 L660 402 L595 420 Z" fill="#f1e7d3" opacity=".92" />
            <rect x="0" y="560" width="1440" height="150" fill="url(#mist)" />
          </svg>
        </Layer>

        {/* hills, pagoda, torii */}
        <Layer progress={p} mx={mx} my={my} depth={24} scroll={110} className="-inset-[4%]">
          <svg {...svgProps}>
            <path d="M0 900 L0 700 C200 640 340 690 480 660 C620 630 760 700 900 670 C1060 635 1240 690 1440 650 L1440 900 Z" fill="#1d1420" />
            <Pagoda x={300} y={672} />
          </svg>
        </Layer>

        {/* near ground */}
        <Layer progress={p} mx={mx} my={my} depth={38} scroll={130} className="-inset-[4%]">
          <svg {...svgProps}>
            <path d="M0 900 L0 790 C240 760 420 805 640 785 C860 765 1100 805 1440 765 L1440 900 Z" fill="#16130f" />
          </svg>
        </Layer>
        <Layer progress={p} mx={mx} my={my} depth={38} scroll={130} className="bottom-[9%] left-[6%] hidden w-[13vw] max-w-[200px] md:block">
          <Torii className="w-full" />
        </Layer>

        {/* samurai on the rock */}
        <Layer progress={p} mx={mx} my={my} depth={48} scroll={0} className="-bottom-[2%] right-[2%] w-[38vw] max-w-[300px] md:right-[9%] md:w-[19vw]">
          <motion.div initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 2.6, duration: 1.2, ease }}>
            <Samurai draw={draw} className="w-full overflow-visible drop-shadow-[0_0_30px_rgba(200,55,29,.25)]" />
          </motion.div>
        </Layer>

        <Petals count={26} className="z-20" />

        {/* foreground cherry branch */}
        <Layer progress={p} mx={mx} my={my} depth={70} scroll={320} className="-left-[3%] -top-[2%] z-40 w-[70vw] max-w-[620px] md:w-[44vw]">
          <svg viewBox="0 0 620 360" className="sway w-full" aria-hidden>
            <path d="M-10 40 C120 60 200 40 300 90 C380 130 440 120 520 160" stroke="#16130f" strokeWidth="14" fill="none" strokeLinecap="round" />
            <path d="M200 52 C230 20 270 10 310 14" stroke="#16130f" strokeWidth="7" fill="none" strokeLinecap="round" />
            <path d="M330 104 C350 150 340 190 360 230" stroke="#16130f" strokeWidth="7" fill="none" strokeLinecap="round" />
            <path d="M440 132 C480 110 520 108 560 120" stroke="#16130f" strokeWidth="6" fill="none" strokeLinecap="round" />
            {[
              [90, 52, 16], [140, 40, 13], [210, 60, 18], [260, 20, 14], [312, 14, 15], [300, 86, 17],
              [350, 148, 14], [362, 228, 16], [340, 190, 11], [420, 124, 15], [470, 112, 13], [520, 158, 17],
              [560, 120, 14], [240, 72, 10], [180, 36, 9], [395, 138, 9], [500, 140, 10],
            ].map(([x, y, r], i) => (
              <Blossom key={i} cx={x} cy={y} r={r} fill={i % 3 ? "#f4b6c2" : "#fbd3dc"} />
            ))}
          </svg>
        </Layer>

        {/* battō caption, appears once the blade is drawn */}
        <motion.div
          style={{ opacity: battoOpacity, y: battoY }}
          className="absolute left-6 top-1/3 z-30 flex items-start gap-5 md:left-[12%]"
        >
          <span className="vertical font-serif text-6xl font-extrabold text-shu drop-shadow-[0_4px_20px_rgba(0,0,0,.4)] md:text-8xl">
            抜刀
          </span>
          <div className="max-w-[14rem] pt-2">
            <p className="text-xs uppercase tracking-[0.4em] text-kin">Battō</p>
            <p className="mt-3 font-serif text-2xl font-semibold leading-tight text-washi md:text-4xl">
              The blade is drawn.
            </p>
            <p className="mt-3 text-sm text-washi/70">Ready for the next challenge. Scroll on to see the work.</p>
          </div>
        </motion.div>

        {/* vertical kanji */}
        <motion.div
          style={{ opacity: fade }}
          className="vertical absolute right-4 top-28 z-30 font-serif text-sm tracking-[0.6em] text-washi/70 md:right-10 md:text-base"
        >
          武士道 · 侍の道
        </motion.div>

        {/* copy */}
        <motion.div style={{ y: textY, opacity: fade }} className="relative z-30 flex h-full flex-col items-center justify-center px-6 pb-24 text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.4, duration: 0.8 }}
            className="mb-6 text-xs uppercase tracking-[0.45em] text-kin sm:text-sm"
          >
            侍 · Ayush Kankale · MERN Stack Developer
          </motion.p>
          <h1 className="font-serif text-[clamp(3rem,9.5vw,8.5rem)] font-semibold leading-[0.98] tracking-tight text-washi drop-shadow-[0_4px_30px_rgba(0,0,0,.35)]">
            {["Code forged", "like a", "katana."].map((line, i) => (
              <span key={line} className="block overflow-hidden pb-2">
                <motion.span
                  className={`block ${i === 2 ? "italic text-sakura" : ""}`}
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, delay: 2.2 + i * 0.15, ease }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.9, duration: 1 }}
            className="mt-8 max-w-xl text-base text-washi/85 sm:text-lg"
          >
            Websites that bring art and discipline together. Sharp, fast and crafted with intent.
          </motion.p>
          <motion.a
            href="#contact"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 3.1, duration: 0.6 }}
            whileHover={{ scale: 1.06 }}
            className="mt-10 rounded-sm bg-shu px-9 py-3.5 text-sm font-bold uppercase tracking-[0.3em] text-washi shadow-[0_10px_40px_-10px_rgba(200,55,29,.8)]"
          >
            Let&apos;s talk
          </motion.a>
        </motion.div>

        <motion.div
          style={{ opacity: fade }}
          className="absolute bottom-8 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-washi/70"
        >
          Scroll
          <motion.span animate={{ scaleY: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.8 }} className="h-10 w-px origin-top bg-washi/70" />
        </motion.div>
      </div>
    </section>
  );
}
