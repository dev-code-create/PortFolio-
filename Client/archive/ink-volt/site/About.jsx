import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

const text =
  "I'm Ayush, a MERN stack developer who cares about the details most people never notice: the easing of a hover, the weight of a headline, the milliseconds before a page responds. I turn ideas into fast, accessible and genuinely enjoyable products.";

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.25em] inline-block">
      {children}
    </motion.span>
  );
}

const capabilities = [
  { n: "01", t: "Frontend", d: "Interfaces that feel alive.", s: ["React", "Next.js", "Tailwind CSS", "Motion"] },
  { n: "02", t: "Backend", d: "APIs built to last.", s: ["Node.js", "Express", "MongoDB", "MySQL"] },
  { n: "03", t: "Craft", d: "The last 10% that matters.", s: ["Three.js", "Animation", "Performance", "Accessibility"] },
];

export default function About() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 50%"] });
  const words = text.split(" ");

  return (
    <section id="about" className="px-6 py-28 md:px-10">
      <div className="grid gap-10 md:grid-cols-12">
        <p className="font-mono text-xs uppercase tracking-widest text-fg/50 md:col-span-3">(About)</p>
        <p ref={ref} className="text-3xl font-medium leading-[1.15] tracking-tight md:col-span-9 md:text-6xl">
          {words.map((w, i) => (
            <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
              {w}
            </Word>
          ))}
        </p>
      </div>

      <div className="mt-28 grid gap-px overflow-hidden rounded-2xl border border-fg/15 bg-fg/15 md:grid-cols-3">
        {capabilities.map((c, i) => (
          <motion.div
            key={c.n}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="group flex min-h-[22rem] flex-col justify-between bg-ink p-8 transition-colors duration-500 hover:bg-brand hover:text-ink"
          >
            <div className="flex items-start justify-between">
              <span className="font-mono text-xs opacity-60">{c.n}</span>
              <span className="font-serif text-2xl italic opacity-80">{c.d}</span>
            </div>
            <div>
              <h3 className="text-5xl font-semibold tracking-tight">{c.t}</h3>
              <ul className="mt-6 flex flex-wrap gap-2">
                {c.s.map((s) => (
                  <li key={s} className="rounded-full border border-current/30 px-3 py-1 font-mono text-xs opacity-80" style={{ borderColor: "currentColor" }}>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
