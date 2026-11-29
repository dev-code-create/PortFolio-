import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const links = [
  { label: "Work", jp: "作品", href: "#work" },
  { label: "Process", jp: "道", href: "#process" },
  { label: "About", jp: "私", href: "#about" },
  { label: "Contact", jp: "連絡", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 2.3, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-4 transition-all duration-500 md:px-12 ${
          scrolled ? "bg-ink/75 backdrop-blur-xl" : ""
        }`}
      >
        <a href="#top" className="flex items-center gap-3">
          <span className="flex h-10 w-10 -rotate-3 items-center justify-center rounded-md bg-shu font-serif text-xl font-extrabold text-washi">
            侍
          </span>
          <span className="hidden font-serif text-lg font-semibold tracking-wide text-washi sm:block">Ayush K.</span>
        </a>

        <nav className="hidden items-center gap-10 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative flex flex-col items-center text-sm uppercase tracking-[0.2em] text-washi/80 hover:text-washi"
            >
              <span className="font-serif text-[10px] tracking-[0.3em] text-shu transition group-hover:-translate-y-0.5">
                {l.jp}
              </span>
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-shu transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden bg-shu px-5 py-2 text-sm font-bold uppercase tracking-widest text-washi transition hover:bg-washi hover:text-ink md:block"
        >
          Let&apos;s talk
        </a>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
          className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
        >
          <span className={`h-px w-6 bg-washi transition ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
          <span className={`h-px w-6 bg-washi transition ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
        </button>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "circle(0% at 90% 5%)" }}
            animate={{ clipPath: "circle(150% at 90% 5%)" }}
            exit={{ clipPath: "circle(0% at 90% 5%)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col items-start justify-center gap-6 bg-shu px-8 text-washi md:hidden"
          >
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-4 font-serif text-6xl font-semibold"
              >
                <span className="text-2xl text-ink">{l.jp}</span>
                {l.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
