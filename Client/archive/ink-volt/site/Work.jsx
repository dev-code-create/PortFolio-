import { useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform, useVelocity } from "motion/react";
import { ArrowUpRight, Github } from "lucide-react";
import { projects } from "../data/projects";

export default function Work() {
  const [active, setActive] = useState(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 22 });
  const sy = useSpring(y, { stiffness: 180, damping: 22 });
  // tilt the preview with horizontal speed
  const rotate = useTransform(useVelocity(sx), [-1500, 1500], [-10, 10]);

  return (
    <section id="work" className="px-6 py-28 md:px-10" onMouseMove={(e) => { x.set(e.clientX); y.set(e.clientY); }}>
      <div className="mb-16 flex items-end justify-between gap-6">
        <h2 className="text-6xl font-semibold tracking-tight md:text-9xl">
          Work<sup className="ml-2 align-top font-mono text-base font-normal text-fg/50 md:text-xl">({projects.length})</sup>
        </h2>
        <p className="hidden max-w-xs text-right text-fg/60 md:block">
          Selected projects — <em className="font-serif text-lg text-fg">built, shipped and live.</em>
        </p>
      </div>

      <ul className="border-b border-fg/15" onMouseLeave={() => setActive(null)}>
        {projects.map((p, i) => (
          <li
            key={p.id}
            onMouseEnter={() => setActive(i)}
            className="group relative grid grid-cols-12 items-center gap-4 overflow-hidden border-t border-fg/15 py-8 md:py-10"
          >
            {/* hover fill */}
            <span className="absolute inset-0 origin-bottom scale-y-0 bg-fg transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-y-100" />

            <span className="relative col-span-2 font-mono text-xs text-fg/50 transition-colors duration-500 group-hover:text-ink/60 md:col-span-1">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="relative col-span-10 md:col-span-5">
              <a
                href={p.live}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="View"
                className="block text-4xl font-semibold tracking-tight transition-all duration-500 after:absolute after:inset-0 group-hover:translate-x-3 group-hover:text-ink md:text-6xl"
              >
                {p.title}
              </a>
              <p className="mt-2 max-w-md text-sm text-fg/60 transition-colors duration-500 group-hover:text-ink/70">{p.description}</p>
              <img src={p.image} alt="" loading="lazy" className="mt-5 aspect-[16/10] w-full rounded-lg object-cover md:hidden" />
            </div>
            <span className="relative col-span-6 hidden text-fg/70 transition-colors duration-500 group-hover:text-ink md:col-span-3 md:block">
              {p.category}
            </span>
            <div className="relative col-span-12 flex items-center justify-between gap-3 md:col-span-3 md:justify-end">
              <span className="font-mono text-xs uppercase text-fg/50 transition-colors duration-500 group-hover:text-ink/60">
                {p.tech.join(" · ")}
              </span>
              <a
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${p.title} source on GitHub`}
                className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-fg/25 transition-colors duration-500 hover:bg-brand hover:text-ink group-hover:border-ink/30 group-hover:text-ink"
              >
                <Github size={16} />
              </a>
              <ArrowUpRight className="hidden shrink-0 text-ink opacity-0 transition duration-500 group-hover:opacity-100 md:block" />
            </div>
          </li>
        ))}
      </ul>

      {/* floating preview that follows the pointer (desktop) */}
      <AnimatePresence>
        {active !== null && (
          <motion.div
            aria-hidden
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.6, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{ x: sx, y: sy, rotate, translateX: "-50%", translateY: "-50%" }}
            className="pointer-events-none fixed left-0 top-0 z-40 hidden h-[260px] w-[400px] overflow-hidden rounded-xl shadow-2xl md:block"
          >
            <motion.div
              className="h-full w-full"
              animate={{ y: `${-active * 100}%` }}
              transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            >
              {projects.map((p) => (
                <img key={p.id} src={p.image} alt="" className="h-full w-full object-cover" />
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
