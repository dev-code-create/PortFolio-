import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import Counter from "../components/Counter";
import { Reveal, SectionHeading, Stagger, StaggerItem } from "../components/Reveal";
import { about, site } from "../data/data";

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.28em] inline-block">
      {children}
    </motion.span>
  );
}

export default function About() {
  const section = useRef(null);
  const para = useRef(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start end", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], [70, -70]);
  const { scrollYProgress: read } = useScroll({ target: para, offset: ["start 85%", "end 55%"] });
  const words = about.body.split(" ");

  return (
    <section id="about" ref={section} className="section-y relative overflow-hidden">
      <div aria-hidden className="blob-b absolute -left-40 top-1/3 -z-10 h-96 w-96 rounded-full bg-vio/20 blur-[120px]" />
      <div className="container-x grid items-center gap-16 lg:grid-cols-12">
        {/* parallax photo with spinning gradient border */}
        <Reveal className="mx-auto w-full max-w-sm lg:col-span-5">
          <motion.div style={{ y: photoY }} className="relative aspect-square">
            <div className="absolute inset-0 overflow-hidden rounded-full p-[3px]">
              <div className="spin-slow absolute -inset-1/2 bg-[conic-gradient(from_0deg,#7C5CFF,#00E5FF,#FF4D8D,#7C5CFF)]" />
              <div className="relative h-full w-full overflow-hidden rounded-full bg-page">
                <img
                  src={site.photo}
                  alt={`Portrait of ${site.name}`}
                  width="640"
                  height="640"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="card absolute -bottom-2 -right-2 rotate-3 px-4 py-3 font-mono text-xs shadow-xl sm:-right-6">
              <span className="text-aqua">const</span> me = <span className="text-hot">&quot;builder&quot;</span>;
            </div>
          </motion.div>
        </Reveal>

        <div className="lg:col-span-7">
          <SectionHeading eyebrow="About me" title={about.heading.split(",")[0] + ","} accent={about.heading.split(",")[1].trim()} />

          <p ref={para} className="mt-10 text-xl leading-relaxed sm:text-2xl">
            {words.map((w, i) => (
              <Word key={i} progress={read} range={[i / words.length, (i + 1) / words.length]}>
                {w}
              </Word>
            ))}
          </p>

          <Stagger className="mt-12 grid grid-cols-3 gap-3 sm:gap-5">
            {about.stats.map((s) => (
              <StaggerItem key={s.label} className="card p-4 sm:p-6">
                <div className="font-display text-3xl font-bold text-gradient sm:text-5xl">
                  <Counter value={s.value} decimals={s.decimals || 0} suffix={s.suffix || ""} />
                </div>
                <p className="mt-2 text-xs text-muted sm:text-sm">{s.label}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
