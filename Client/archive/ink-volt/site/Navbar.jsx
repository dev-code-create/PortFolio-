import { motion } from "motion/react";
import { Moon, Sun } from "lucide-react";
import { useLocalTime } from "./hooks";

const items = [
  { n: "01", label: "Work", href: "#work" },
  { n: "02", label: "About", href: "#about" },
  { n: "03", label: "Contact", href: "#contact" },
];

// Blend-difference header: stays legible over any section, in either theme.
export default function Navbar({ theme, onToggleTheme }) {
  const time = useLocalTime();
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-5 text-white mix-blend-difference md:px-10"
    >
      <a href="#top" className="text-lg font-semibold tracking-tight">
        AK<sup className="text-[10px]">©</sup>
      </a>

      <nav aria-label="Primary" className="flex items-center gap-5 md:gap-10">
        {items.map((i) => (
          <a key={i.href} href={i.href} className="group flex items-baseline gap-1.5 text-sm">
            <span className="hidden font-mono text-[10px] opacity-60 md:inline">{i.n}</span>
            <span className="relative">
              {i.label}
              <span className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-white transition-transform duration-300 group-hover:origin-left group-hover:scale-x-100" />
            </span>
          </a>
        ))}
      </nav>

      <div className="flex items-center gap-4">
        <span className="hidden font-mono text-xs tabular-nums md:inline">IN {time}</span>
        <button
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 transition hover:bg-white hover:text-black"
        >
          {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </div>
    </motion.header>
  );
}
