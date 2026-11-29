import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "motion/react";
import { Petals } from "./Decor";

function Counter({ to, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 2, ease: "easeOut", onUpdate: (v) => setVal(Math.round(v)) });
    return () => c.stop();
  }, [inView, to]);
  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

const words =
  "A developer who treats code like a craft: patient, precise and always sharpening. I build smooth, animated interfaces and the APIs behind them.".split(" ");

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-20%" });

  return (
    <section id="about" className="washi relative overflow-hidden px-6 py-32 md:px-12">
      <Petals count={12} />
      <div ref={ref} className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-12">
        {/* ensō circle painted on view */}
        <div className="relative mx-auto aspect-square w-full max-w-[420px] lg:col-span-5">
          <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full -rotate-[70deg]" aria-hidden>
            <motion.circle
              cx="100" cy="100" r="80"
              stroke="#16130f" strokeWidth="13" strokeLinecap="round" fill="none"
              initial={{ pathLength: 0 }}
              animate={inView ? { pathLength: 0.92 } : {}}
              transition={{ duration: 1.8, ease: [0.65, 0, 0.35, 1] }}
            />
          </svg>
          <motion.span
            initial={{ opacity: 0, scale: 0.6 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="absolute inset-0 flex items-center justify-center font-serif text-[9rem] font-extrabold text-shu md:text-[11rem]"
          >
            侍
          </motion.span>
        </div>

        <div className="lg:col-span-7">
          <p className="mb-6 text-xs uppercase tracking-[0.45em] text-shu">私について · About</p>
          <h2 className="mb-8 font-serif text-4xl font-semibold md:text-6xl">
            A.K. stands for <em className="text-shu">Artisan of Kode.</em>
          </h2>
          <p className="font-serif text-2xl leading-snug md:text-3xl">
            {words.map((w, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0.15 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: 0.6 + i * 0.05, duration: 0.5 }}
                className="mr-[0.25em] inline-block"
              >
                {w}
              </motion.span>
            ))}
          </p>

          <div className="mt-14 grid grid-cols-3 gap-6 border-t border-ink/15 pt-10">
            {[
              { to: 5, suffix: "+", label: "Projects" },
              { to: 10, suffix: "+", label: "Technologies" },
              { to: 100, suffix: "%", label: "Dedication" },
            ].map((s) => (
              <div key={s.label}>
                <div className="font-serif text-5xl font-extrabold text-shu md:text-7xl">
                  <Counter to={s.to} suffix={s.suffix} />
                </div>
                <div className="mt-2 text-xs uppercase tracking-[0.3em] text-ink/60">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
