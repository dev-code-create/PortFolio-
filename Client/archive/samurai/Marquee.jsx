import { techStack } from "../data/projects";

const kanji = ["刀", "道", "技", "心", "力"];

export default function Marquee() {
  const items = [...techStack, ...techStack];
  return (
    <div className="marquee relative z-10 -mt-px overflow-hidden bg-shu py-5 text-washi">
      <div className="marquee-track flex w-max items-center gap-10 whitespace-nowrap">
        {items.map((t, i) => (
          <span key={i} className="flex items-center gap-10">
            <span className="font-serif text-4xl font-semibold md:text-6xl">{t}</span>
            <span className="font-serif text-2xl text-ink/70 md:text-3xl">{kanji[i % kanji.length]}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
