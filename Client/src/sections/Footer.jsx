import { useState } from "react";
import { motion } from "motion/react";
import { Rocket } from "lucide-react";
import { scrollToTarget } from "../hooks/useLenis";
import { site } from "../data/data";

export default function Footer() {
  const [launching, setLaunching] = useState(false);

  const launch = () => {
    if (launching) return;
    setLaunching(true);
    setTimeout(() => scrollToTarget(0, 0), 350);
    setTimeout(() => setLaunching(false), 1600);
  };

  return (
    <footer className="border-t border-line/[0.08]">
      <div className="container-x flex flex-col items-center justify-between gap-6 py-10 sm:flex-row">
        <p className="text-sm text-muted">
          © {new Date().getFullYear()} {site.name}. Designed & built with React, GSAP and Framer Motion.
        </p>
        <button
          onClick={launch}
          aria-label="Back to top"
          className="group relative grid h-14 w-14 place-items-center overflow-hidden rounded-full border border-line/10 bg-surface transition-colors hover:border-vio"
        >
          <motion.span
            animate={launching ? { y: [-0, 6, -80], rotate: [-45, -45, -45] } : { y: 0, rotate: -45 }}
            transition={launching ? { duration: 0.9, times: [0, 0.25, 1], ease: "easeIn" } : { duration: 0 }}
            className="relative block"
          >
            <Rocket size={22} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            <motion.span
              aria-hidden
              className="absolute -bottom-2 left-0 h-3 w-1.5 rounded-full bg-gradient-to-b from-hot to-transparent"
              animate={{ opacity: launching ? 1 : 0, scaleY: launching ? [1, 1.6, 1] : 1 }}
              transition={{ duration: 0.3, repeat: launching ? 3 : 0 }}
            />
          </motion.span>
        </button>
      </div>
    </footer>
  );
}
