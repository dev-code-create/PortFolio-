import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Github, ArrowUpRight } from "lucide-react";
import { projects } from "../data/projects";
import { Blossom, Hanko } from "./Decor";

const numerals = ["壱", "弐", "参", "肆", "伍", "陸", "漆", "捌"];

function ProjectCard({ project, index, total }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <div ref={ref} className="sticky top-0 flex min-h-screen items-center px-4 py-20 md:px-12" style={{ zIndex: index }}>
      <motion.article
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="washi relative mx-auto grid w-full max-w-7xl gap-8 border border-ink/15 p-6 shadow-[0_40px_100px_-40px_rgba(22,19,15,.55)] md:grid-cols-12 md:p-10"
      >
        {/* scroll rollers */}
        <span className="absolute -top-2 left-4 right-4 h-2 rounded-full bg-ink/80" />
        <span className="absolute -bottom-2 left-4 right-4 h-2 rounded-full bg-ink/80" />

        <div className="flex flex-col justify-between md:col-span-5">
          <div>
            <div className="mb-6 flex items-start justify-between">
              <Hanko className="h-14 w-14 -rotate-6 text-3xl">{numerals[index]}</Hanko>
              <span className="text-xs tracking-[0.3em] text-ink/50">
                {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </span>
            </div>
            <p className="mb-3 text-xs uppercase tracking-[0.3em] text-shu">{project.category}</p>
            <h3 className="font-serif text-5xl font-semibold leading-none md:text-7xl">{project.title}</h3>
            <p className="mt-6 max-w-md text-ink/70">{project.description}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <li key={t} className="border border-ink/25 px-3 py-1 text-xs text-ink/80">
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 bg-ink px-6 py-3 text-sm font-bold uppercase tracking-widest text-washi transition hover:bg-shu"
            >
              The project&apos;s story
              <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} on GitHub`}
              className="flex h-11 w-11 items-center justify-center border border-ink/30 transition hover:bg-ink hover:text-washi"
            >
              <Github className="h-5 w-5" />
            </a>
          </div>
        </div>

        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor
          className="group relative block aspect-[4/3] overflow-hidden border-[10px] border-ink md:col-span-7 md:aspect-auto md:min-h-[26rem]"
        >
          <motion.img
            src={project.image}
            alt={project.title}
            style={{ y: imgY, scale: 1.25 }}
            className="absolute inset-0 h-full w-full object-cover grayscale-[35%] transition duration-700 group-hover:grayscale-0"
          />
          <span className="absolute inset-0 bg-shu/0 mix-blend-multiply transition duration-700 group-hover:bg-shu/10" />
        </a>
      </motion.article>
    </div>
  );
}

export default function Work() {
  return (
    <section id="work" className="washi relative">
      <div className="px-6 pb-6 pt-28 md:px-12">
        <div className="mx-auto flex max-w-7xl items-start justify-between gap-8">
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.45em] text-shu">Selected work</p>
            <h2 className="font-serif text-7xl font-semibold md:text-[10rem] md:leading-none">
              Work<span className="text-shu">.</span>
            </h2>
            <p className="mt-6 max-w-md text-ink/70">
              A few projects forged with patience, sharpened with care and shipped with purpose.
            </p>
          </div>
          <span className="vertical font-serif text-6xl font-extrabold text-shu md:text-8xl">作品</span>
        </div>

        {/* blooming band */}
        <div className="mx-auto mt-14 flex max-w-7xl items-center justify-between overflow-hidden border-y border-ink/15 py-5">
          {Array.from({ length: 14 }).map((_, i) => (
            <motion.svg
              key={i}
              viewBox="-20 -20 40 40"
              className="h-8 w-8 shrink-0 md:h-10 md:w-10"
              initial={{ scale: 0, rotate: -90 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, type: "spring", stiffness: 160, damping: 12 }}
            >
              <Blossom r={i % 2 ? 14 : 18} fill={i % 3 ? "#f4b6c2" : "#e8909f"} />
            </motion.svg>
          ))}
        </div>
      </div>

      {projects.map((p, i) => (
        <ProjectCard key={p.id} project={p} index={i} total={projects.length} />
      ))}
    </section>
  );
}
