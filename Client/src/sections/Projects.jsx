import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Github, Lock } from "lucide-react";
import { SectionHeading } from "../components/Reveal";
import { projects } from "../data/data";

function Placeholder({ title }) {
  return (
    <div className="relative grid h-full w-full place-items-center overflow-hidden bg-page">
      <div className="absolute -left-10 -top-10 h-56 w-56 rounded-full bg-vio/40 blur-3xl" />
      <div className="absolute -bottom-10 right-0 h-56 w-56 rounded-full bg-aqua/30 blur-3xl" />
      <div className="absolute bottom-0 left-1/3 h-40 w-40 rounded-full bg-hot/25 blur-3xl" />
      <div className="absolute inset-0 bg-[linear-gradient(rgb(var(--line)/.06)_1px,transparent_1px),linear-gradient(90deg,rgb(var(--line)/.06)_1px,transparent_1px)] bg-[size:32px_32px]" />
      <span className="relative font-display text-5xl font-bold tracking-tight opacity-90 sm:text-6xl">
        {title
          .split(" ")
          .map((w) => w[0])
          .join("")}
      </span>
    </div>
  );
}

function ProjectCard({ p, i }) {
  return (
    <article
      data-cursor
      className="group card relative flex w-full shrink-0 flex-col overflow-hidden transition-colors duration-500 hover:border-vio/40 md:w-[min(62vw,620px)]"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.06]">
          {p.image ? (
            <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" decoding="async" className="h-full w-full object-cover" />
          ) : (
            <Placeholder title={p.title} />
          )}
        </div>

        {/* hover reveal */}
        <div className="absolute inset-0 flex items-end gap-3 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-5 opacity-0 transition-opacity duration-500 group-focus-within:opacity-100 group-hover:opacity-100 max-md:opacity-100 max-md:bg-none">
          {p.live && (
            <a
              href={p.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 translate-y-4 items-center gap-2 rounded-full bg-white px-5 text-sm font-medium text-black transition-transform duration-500 ease-out hover:scale-105 group-hover:translate-y-0 max-md:translate-y-0"
            >
              Live <ArrowUpRight size={16} />
            </a>
          )}
          {p.github && (
            <a
              href={p.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 translate-y-4 items-center gap-2 rounded-full border border-white/40 bg-black/40 px-5 text-sm font-medium text-white backdrop-blur transition-transform delay-75 duration-500 ease-out hover:scale-105 group-hover:translate-y-0 max-md:translate-y-0"
            >
              <Github size={16} /> GitHub
            </a>
          )}
          {!p.live && !p.github && (
            <span className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/30 bg-black/50 px-5 text-sm text-white backdrop-blur">
              <Lock size={14} /> Client / private build
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-aqua">{p.tagline}</p>
            <h3 className="mt-2 text-2xl font-bold sm:text-3xl">{p.title}</h3>
          </div>
          <span className="font-mono text-sm text-muted">{String(i + 1).padStart(2, "0")}</span>
        </div>
        <p className="text-muted">{p.description}</p>
        <ul className="mt-auto flex flex-wrap gap-2">
          {p.tech.map((t) => (
            <li key={t} className="rounded-full bg-vio/10 px-3 py-1 font-mono text-xs text-vio">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default function Projects() {
  const section = useRef(null);
  const track = useRef(null);
  const [progress, setProgress] = useState(0);

  // Desktop: pin the section and scroll the track horizontally. Mobile / reduced motion: plain stack.
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const distance = () => track.current.scrollWidth - window.innerWidth + 48;
      const tween = gsap.to(track.current, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section.current,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: (self) => setProgress(self.progress),
        },
      });
      return () => tween.scrollTrigger?.kill();
    });
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    return () => {
      mm.revert();
      window.removeEventListener("load", refresh);
    };
  }, []);

  return (
    <section id="projects" ref={section} className="relative overflow-hidden py-24 md:flex md:h-screen md:flex-col md:justify-center md:py-0">
      <div className="container-x flex items-end justify-between gap-6">
        <SectionHeading eyebrow="Selected work" title="Things I've" accent="built." />
        <div className="hidden w-48 shrink-0 md:block" aria-hidden>
          <div className="mb-2 flex justify-between font-mono text-xs text-muted">
            <span>{String(Math.min(projects.length, Math.floor(progress * projects.length) + 1)).padStart(2, "0")}</span>
            <span>{String(projects.length).padStart(2, "0")}</span>
          </div>
          <div className="h-px w-full bg-line/10">
            <div className="h-px origin-left bg-gradient-signature" style={{ transform: `scaleX(${progress})` }} />
          </div>
        </div>
      </div>

      <div
        ref={track}
        className="mt-12 flex flex-col gap-6 px-5 sm:px-8 md:mt-14 md:w-max md:flex-row md:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] md:pr-12"
      >
        {projects.map((p, i) => (
          <ProjectCard key={p.title} p={p} i={i} />
        ))}
      </div>
    </section>
  );
}
