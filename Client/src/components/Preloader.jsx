import { useEffect } from "react";
import { motion } from "motion/react";
import { ease } from "./Reveal";

const curtain = { exit: { transition: { staggerChildren: 0 } } };
const top = { exit: { y: "-100%", transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } } };
const bottom = { exit: { y: "100%", transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } } };

// Name draws in as an SVG stroke, fills with the signature gradient, then the curtain splits open.
export default function Preloader({ onDone }) {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(onDone, reduced ? 400 : 2500);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[200]"
      variants={curtain}
      initial={false}
      exit="exit"
      role="status"
      aria-label="Loading"
    >
      <motion.div variants={top} className="absolute inset-x-0 top-0 h-1/2 bg-page" />
      <motion.div variants={bottom} className="absolute inset-x-0 bottom-0 h-1/2 bg-page" />

      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center gap-6"
        exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.35 } }}
      >
        <svg viewBox="0 0 640 160" className="w-[min(82vw,640px)]" aria-hidden>
          <defs>
            <linearGradient id="pre-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#7C5CFF" />
              <stop offset=".5" stopColor="#00E5FF" />
              <stop offset="1" stopColor="#FF4D8D" />
            </linearGradient>
          </defs>
          <motion.text
            x="50%"
            y="54%"
            textAnchor="middle"
            dominantBaseline="middle"
            fontFamily="'Space Grotesk', system-ui, sans-serif"
            fontSize="136"
            fontWeight="700"
            letterSpacing="4"
            stroke="url(#pre-grad)"
            strokeWidth="1.6"
            fill="url(#pre-grad)"
            strokeDasharray="1100"
            initial={{ strokeDashoffset: 1100, fillOpacity: 0 }}
            animate={{ strokeDashoffset: 0, fillOpacity: 1 }}
            transition={{
              strokeDashoffset: { duration: 1.6, ease: [0.65, 0, 0.35, 1] },
              fillOpacity: { duration: 0.6, delay: 1.35, ease },
            }}
          >
            AYUSH
          </motion.text>
        </svg>
        <motion.div
          className="h-px w-40 origin-left bg-gradient-signature"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 2, ease: [0.65, 0, 0.35, 1] }}
        />
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          Full-stack developer
        </motion.p>
      </motion.div>
    </motion.div>
  );
}
