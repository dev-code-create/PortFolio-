import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

const steps = [
  { k: "一", t: "Meeting", d: "We talk goals, audience and constraints, so every cut has a reason." },
  { k: "二", t: "Figma", d: "Wireframes and polished UI, with motion planned from the very first sketch." },
  { k: "三", t: "Code", d: "Clean, fast, accessible React and Node: tested, reviewed, deployed." },
  { k: "四", t: "Launch", d: "Performance tuning, handover and support once it is out in the world." },
];

export default function Process() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const draw = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="process" ref={ref} className="relative overflow-hidden bg-ink px-6 py-32 text-washi md:px-12">
      <span aria-hidden className="pointer-events-none absolute -right-10 top-10 select-none font-serif text-[40vw] font-extrabold leading-none text-washi/[0.03]">
        道
      </span>
      <div className="relative mx-auto max-w-7xl">
        <p className="mb-4 text-xs uppercase tracking-[0.45em] text-shu">道 · The way I work</p>
        <h2 className="max-w-4xl font-serif text-5xl font-semibold leading-[1.05] md:text-8xl">
          Designing and building, <em className="text-sakura">one stroke at a time.</em>
        </h2>

        {/* brush stroke that paints as you scroll */}
        <svg viewBox="0 0 1200 60" className="mt-16 w-full" preserveAspectRatio="none" aria-hidden>
          <motion.path
            d="M10 34 C200 14 380 50 600 30 C820 12 1000 48 1190 26"
            stroke="#c8371d"
            strokeWidth="10"
            strokeLinecap="round"
            fill="none"
            style={{ pathLength: draw }}
          />
        </svg>

        <div className="mt-10 grid gap-12 md:grid-cols-4 md:gap-8">
          {steps.map((s, i) => (
            <motion.div
              key={s.k}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.12, duration: 0.7 }}
              className="group"
            >
              <div className="font-serif text-8xl font-extrabold text-shu transition duration-500 group-hover:-translate-y-2 group-hover:text-sakura">
                {s.k}
              </div>
              <h3 className="mt-4 text-xl font-bold uppercase tracking-[0.3em]">{s.t}</h3>
              <p className="mt-3 text-sm text-washi/65">{s.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
