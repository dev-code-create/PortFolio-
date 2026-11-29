import { motion } from "motion/react";

// Intro: ink screen, a seal stamps down, name brushes in, then the curtain lifts.
export default function Loader() {
  return (
    <motion.div
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-ink"
      initial={{ y: 0 }}
      exit={{ y: "-100%" }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      <motion.div
        initial={{ scale: 2.4, opacity: 0, rotate: -12 }}
        animate={{ scale: 1, opacity: 1, rotate: -4 }}
        transition={{ duration: 0.55, ease: [0.5, 0, 0.2, 1.4] }}
        className="flex h-32 w-32 items-center justify-center rounded-lg bg-shu font-serif text-7xl font-extrabold text-washi shadow-[0_0_80px_rgba(200,55,29,.45)]"
      >
        侍
      </motion.div>
      <div className="mt-8 overflow-hidden">
        <motion.p
          initial={{ y: "110%" }}
          animate={{ y: 0 }}
          transition={{ delay: 0.6, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-2xl tracking-[0.35em] text-washi"
        >
          AYUSH KANKALE
        </motion.p>
      </div>
      <motion.span
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.9, duration: 0.9, ease: "easeInOut" }}
        className="mt-4 h-px w-48 origin-left bg-shu"
      />
    </motion.div>
  );
}
