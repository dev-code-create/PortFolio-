import { ArrowUp } from "lucide-react";
import { links } from "../data/projects";
import { useLocalTime } from "./hooks";

export default function Footer() {
  const time = useLocalTime();
  return (
    <footer className="bg-ink px-6 pb-8 pt-20 md:px-10">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="mb-4 font-mono text-xs uppercase tracking-widest text-fg/50">Socials</p>
          <ul className="space-y-2">
            {links.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-lg transition hover:text-brand">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-4">
          <p className="mb-4 font-mono text-xs uppercase tracking-widest text-fg/50">Local time</p>
          <p className="text-lg tabular-nums">{time} IST</p>
        </div>
        <div className="flex md:col-span-4 md:justify-end">
          <a href="#top" className="group flex h-fit min-h-11 items-center gap-2 rounded-full border border-fg/25 px-5 text-sm transition hover:bg-fg hover:text-ink">
            Back to top <ArrowUp size={16} className="transition group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>

      <p aria-hidden className="mt-20 select-none whitespace-nowrap text-[15.5vw] font-semibold uppercase leading-[0.8] tracking-[-0.05em] text-fg/90">
        Ayush<span className="font-serif font-normal normal-case italic text-brand">k.</span>
      </p>

      <div className="mt-8 flex flex-col justify-between gap-3 border-t border-fg/15 pt-6 font-mono text-xs uppercase tracking-widest text-fg/50 md:flex-row">
        <span>© {new Date().getFullYear()} Ayush Kankale</span>
        <span>Designed &amp; built by me</span>
      </div>
    </footer>
  );
}
