import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

// Blend-mode cursor: a dot that grows over links, and shows a label over [data-cursor="…"].
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState({ hover: false, label: "" });
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.5 });

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    setEnabled(true);
    document.body.classList.add("has-cursor");
    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const labelled = e.target.closest("[data-cursor]");
      const hover = !!e.target.closest("a, button, input, textarea, label");
      setMode({ hover: hover || !!labelled, label: labelled?.dataset.cursor || "" });
    };
    window.addEventListener("mousemove", move);
    return () => {
      window.removeEventListener("mousemove", move);
      document.body.classList.remove("has-cursor");
    };
  }, [x, y]);

  if (!enabled) return null;
  const size = mode.label ? 96 : mode.hover ? 48 : 12;
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[150] flex items-center justify-center rounded-full bg-white mix-blend-difference"
      style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
      animate={{ width: size, height: size }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
    >
      {mode.label && (
        <span className="font-mono text-[11px] uppercase tracking-widest text-black">{mode.label}</span>
      )}
    </motion.div>
  );
}
