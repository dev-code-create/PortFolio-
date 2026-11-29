import { techStack } from "../data/projects";

function Row({ items, reverse, outline }) {
  return (
    <div className="flex overflow-hidden">
      <div className={`marquee-track flex w-max shrink-0 items-center gap-8 pr-8 ${reverse ? "reverse" : ""}`}>
        {[...items, ...items].map((t, i) => (
          <span key={i} className="flex items-center gap-8">
            <span className={`text-5xl font-semibold uppercase tracking-tight md:text-7xl ${outline ? "outline-text" : ""}`}>
              {t}
            </span>
            <span className="text-3xl text-brand">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Marquee() {
  return (
    <div aria-hidden className="marquee space-y-3 border-y border-fg/15 py-8">
      <Row items={techStack} />
      <Row items={[...techStack].reverse()} reverse outline />
    </div>
  );
}
