import { lazy, Suspense } from "react";
import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useLocalTime } from "./hooks";
import { links } from "../data/projects";

const Blob = lazy(() => import("./Blob"));
const ease = [0.22, 1, 0.36, 1];

function BigLine({ text, delay, className = "" }) {
  return (
    <span className={`flex overflow-hidden ${className}`}>
      {text.split("").map((ch, i) => (
        <motion.span
          key={i}
          className="swap"
          initial={{ y: "105%" }}
          animate={{ y: 0 }}
          transition={{ duration: 1, delay: delay + i * 0.04, ease }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

export default function Hero({ ready, theme }) {
  const time = useLocalTime();
  const d = ready ? 0 : 99; // hold the intro until the preloader leaves
  const accent = theme === "light" ? "#3047ff" : "#c6ff3d";

  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden px-6 pb-6 pt-28 md:px-10">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <Suspense fallback={null}>
          <Blob accent={accent} />
        </Suspense>
      </div>

      {/* intro */}
      <div className="relative grid gap-10 md:grid-cols-12">
        <motion.p
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : {}}
          transition={{ delay: d + 0.6, duration: 0.8 }}
          className="font-mono text-xs uppercase tracking-widest text-fg/60 md:col-span-4"
        >
          (Portfolio — {new Date().getFullYear()})
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: d + 0.7, duration: 0.9, ease }}
          className="max-w-md md:col-span-5 md:col-start-8"
        >
          <p className="text-xl leading-snug md:text-2xl">
            I&apos;m a MERN stack developer building fast, tactile web experiences{" "}
            <em className="font-serif text-[1.15em] text-brand">where every pixel moves with purpose.</em>
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#work" className="group flex min-h-11 items-center gap-2 rounded-full bg-fg px-5 text-sm font-medium text-ink">
              View work <ArrowDown size={16} className="transition group-hover:translate-y-0.5" />
            </a>
            <a
              href={links.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-11 items-center gap-2 rounded-full border border-fg/30 px-5 text-sm transition hover:border-fg"
            >
              Résumé <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </motion.div>
      </div>

      {/* meta strip + giant name */}
      <div className="relative">
        <motion.div
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : {}}
          transition={{ delay: d + 0.9, duration: 0.8 }}
          className="mb-4 flex flex-wrap justify-between gap-4 border-b border-fg/15 pb-4 font-mono text-xs uppercase tracking-widest text-fg/70"
        >
          <span>MERN Stack Developer</span>
          <span>Based in India · {time}</span>
          <span className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="ping absolute inline-flex h-full w-full rounded-full bg-brand" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
            </span>
            Open to work
          </span>
        </motion.div>

        <h1 aria-label="Ayush Kankale" className="select-none text-[clamp(4rem,17.5vw,20rem)] font-semibold uppercase leading-[0.82] tracking-[-0.045em]">
          {ready && (
            <>
              <BigLine text="Ayush" delay={0.1} />
              <BigLine text="Kankale" delay={0.25} className="justify-end" />
            </>
          )}
        </h1>
      </div>
    </section>
  );
}
