import { useEffect, useState } from "react";
import { animate, motion } from "motion/react";

export default function Preloader({ onDone }) {
  const [n, setN] = useState(0);

  useEffect(() => {
    const c = animate(0, 100, {
      duration: 1.5,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setN(Math.round(v)),
      onComplete: () => setTimeout(onDone, 250),
    });
    return () => c.stop();
  }, [onDone]);

  return (
    <motion.div
      exit={{ y: "-100%" }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[200] flex flex-col justify-between bg-fg p-6 text-ink md:p-10"
    >
      <div className="flex justify-between font-mono text-xs uppercase tracking-widest">
        <span>Ayush Kankale</span>
        <span>Portfolio ©{new Date().getFullYear()}</span>
      </div>
      <div className="flex items-end justify-between gap-6">
        <span className="font-mono text-xs uppercase tracking-widest">Loading experience</span>
        <span className="text-[24vw] font-semibold leading-[0.8] tracking-tighter tabular-nums">{n}</span>
      </div>
      <motion.span
        className="absolute bottom-0 left-0 h-1 bg-brand"
        style={{ width: `${n}%` }}
      />
    </motion.div>
  );
}
