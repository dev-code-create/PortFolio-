import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { nav, site } from "../data/data";
import { lockScroll, scrollToTarget } from "../hooks/useLenis";
import { ease } from "./Reveal";

export default function Navbar({ theme, onToggleTheme }) {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // hide on scroll down, show on scroll up
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 160 && !open);
    setScrolled(y > 20);
  });

  useEffect(() => {
    lockScroll(open);
  }, [open]);

  const go = (e, href) => {
    e.preventDefault();
    setOpen(false);
    scrollToTarget(href);
  };

  return (
    <>
      <motion.header
        animate={{ y: hidden ? "-110%" : "0%" }}
        transition={{ duration: 0.45, ease }}
        className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-6"
      >
        <nav
          aria-label="Primary"
          className={`mx-auto flex max-w-6xl items-center justify-between rounded-full border px-3 py-2 transition-[background-color,border-color,box-shadow] duration-500 sm:px-4 ${
            scrolled
              ? "border-line/10 bg-surface/60 shadow-lg shadow-black/10 backdrop-blur-xl"
              : "border-transparent bg-transparent"
          }`}
        >
          <a href="#top" onClick={(e) => go(e, "#top")} className="flex items-center gap-2 pl-1" aria-label="Back to top">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-signature font-display text-sm font-bold text-white">
              {site.initials}
            </span>
            <span className="hidden font-display font-semibold sm:block">{site.firstName}</span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {nav.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  onClick={(e) => go(e, n.href)}
                  className="group relative rounded-full px-4 py-2 text-sm text-muted transition-colors hover:text-fg"
                >
                  {n.label}
                  <span className="absolute inset-x-4 bottom-1 h-px origin-left scale-x-0 bg-gradient-signature transition-transform duration-300 ease-out group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <motion.button
              whileTap={{ scale: 0.9, rotate: -20 }}
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="grid h-11 w-11 place-items-center rounded-full border border-line/10 transition-colors hover:border-vio hover:text-vio"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                </motion.span>
              </AnimatePresence>
            </motion.button>
            <a
              href={site.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-h-11 items-center rounded-full bg-fg px-5 text-sm font-medium text-page transition-transform hover:scale-[1.04] active:scale-95 sm:inline-flex"
            >
              Resume
            </a>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="grid h-11 w-11 place-items-center rounded-full border border-line/10 md:hidden"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-page/95 backdrop-blur-xl md:hidden"
          >
            <motion.ul
              className="flex h-full flex-col justify-center gap-2 px-8"
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } } }}
            >
              {nav.map((n, i) => (
                <motion.li
                  key={n.href}
                  variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { ease, duration: 0.6 } } }}
                >
                  <a href={n.href} onClick={(e) => go(e, n.href)} className="flex items-baseline gap-4 py-2 font-display text-5xl font-bold">
                    <span className="font-mono text-sm text-muted">0{i + 1}</span>
                    {n.label}
                  </a>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
