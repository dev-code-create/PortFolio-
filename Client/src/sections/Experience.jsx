import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { motion } from "motion/react";
import { Briefcase, GraduationCap } from "lucide-react";
import { ease, Reveal, SectionHeading } from "../components/Reveal";
import { timeline } from "../data/data";

export default function Experience() {
  const list = useRef(null);
  const line = useRef(null);

  // the gradient line draws itself as you scroll through the timeline
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        line.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: list.current, start: "top 70%", end: "bottom 70%", scrub: 0.6 },
        }
      );
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="experience" className="section-y relative overflow-hidden">
      <div aria-hidden className="blob-b absolute -left-40 bottom-10 -z-10 h-96 w-96 rounded-full bg-hot/10 blur-[120px]" />
      <div className="container-x">
        <SectionHeading eyebrow="Experience & education" title="Where I've" accent="grown." />

        <ol ref={list} className="relative mt-20">
          <span aria-hidden className="absolute left-5 top-0 h-full w-px bg-line/10 md:left-1/2" />
          <span
            ref={line}
            aria-hidden
            className="absolute left-5 top-0 h-full w-px origin-top bg-gradient-to-b from-vio via-aqua to-hot md:left-1/2"
          />

          {timeline.map((t, i) => {
            const right = i % 2 === 1;
            const Icon = t.type === "education" ? GraduationCap : Briefcase;
            return (
              <li key={t.org} className="relative grid pb-16 pl-16 last:pb-0 md:grid-cols-2 md:pl-0">
                <motion.span
                  aria-hidden
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, margin: "-120px" }}
                  transition={{ type: "spring", stiffness: 260, damping: 16 }}
                  className="absolute left-5 top-1 z-10 grid h-11 w-11 -translate-x-1/2 place-items-center rounded-full bg-gradient-signature text-white shadow-[0_0_30px_rgb(124_92_255/0.6)] md:left-1/2"
                >
                  <Icon size={18} />
                </motion.span>

                <Reveal
                  y={30}
                  className={`card p-6 sm:p-8 ${right ? "md:col-start-2 md:ml-14" : "md:mr-14"}`}
                >
                  <p className="font-mono text-xs uppercase tracking-widest text-aqua">{t.period}</p>
                  <h3 className="mt-3 text-2xl font-bold">{t.title}</h3>
                  <p className="mt-1 text-muted">
                    {t.org} · {t.place}
                  </p>
                  <ul className="mt-5 space-y-2">
                    {t.points.map((pt, k) => (
                      <motion.li
                        key={k}
                        initial={{ opacity: 0, x: -12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ ease, duration: 0.6, delay: 0.2 + k * 0.1 }}
                        className="flex gap-3 text-sm leading-relaxed text-muted sm:text-base"
                      >
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-vio" />
                        {pt}
                      </motion.li>
                    ))}
                  </ul>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
