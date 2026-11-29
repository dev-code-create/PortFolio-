import TiltCard from "../components/TiltCard";
import { SectionHeading, Stagger, StaggerItem } from "../components/Reveal";
import { TechIcon, tech } from "../components/TechIcon";
import { marquee, skillGroups } from "../data/data";

function MarqueeRow({ items, reverse }) {
  return (
    <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
      <ul className={`marquee-track flex w-max shrink-0 gap-4 pr-4 ${reverse ? "reverse" : ""}`}>
        {[...items, ...items].map((key, i) => (
          <li
            key={i}
            aria-hidden={i >= items.length}
            className="flex items-center gap-3 whitespace-nowrap rounded-2xl border border-line/[0.08] bg-surface px-5 py-4 transition-colors hover:border-vio/60"
          >
            <TechIcon name={key} className="h-7 w-7" />
            <span className="font-display text-lg font-medium">{tech[key].label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Skills() {
  const half = Math.ceil(marquee.length / 2);
  return (
    <section id="skills" className="section-y relative overflow-hidden">
      <div aria-hidden className="blob-a absolute -right-40 top-20 -z-10 h-96 w-96 rounded-full bg-aqua/15 blur-[120px]" />
      <div className="container-x">
        <SectionHeading eyebrow="Skills & tools" title="The stack I" accent="ship with." />
      </div>

      <div className="marquee mt-16 space-y-4">
        <MarqueeRow items={marquee.slice(0, half)} />
        <MarqueeRow items={marquee.slice(half)} reverse />
      </div>

      <Stagger className="container-x mt-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, i) => (
          <StaggerItem key={g.title}>
            <TiltCard className="flex h-full flex-col gap-6 p-7">
              <div className="flex items-center justify-between [transform:translateZ(40px)]">
                <span className="grid h-12 w-12 place-items-center rounded-2xl border border-line/10 bg-page">
                  <TechIcon name={g.icon} className="h-6 w-6" />
                </span>
                <span className="font-mono text-xs text-muted">0{i + 1}</span>
              </div>
              <h3 className="text-2xl font-bold [transform:translateZ(30px)]">{g.title}</h3>
              <ul className="flex flex-wrap gap-2 [transform:translateZ(20px)]">
                {g.items.map((s) => (
                  <li key={s} className="rounded-full border border-line/10 px-3 py-1 text-sm text-muted">
                    {s}
                  </li>
                ))}
              </ul>
            </TiltCard>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
