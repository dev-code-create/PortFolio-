import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

// 3D-perspective tilt toward the pointer, with a gradient glow that fades in (opacity only).
export default function TiltCard({ children, className = "", max = 10 }) {
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), { stiffness: 200, damping: 18 });
  const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), { stiffness: 200, damping: 18 });

  return (
    <div className="group relative [perspective:1000px]" data-cursor>
      <span
        aria-hidden
        className="absolute -inset-px rounded-3xl bg-gradient-signature opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-40"
      />
      <motion.div
        className={`card relative h-full [transform-style:preserve-3d] ${className}`}
        style={{ rotateX, rotateY }}
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return;
          const r = e.currentTarget.getBoundingClientRect();
          px.set((e.clientX - r.left) / r.width);
          py.set((e.clientY - r.top) / r.height);
        }}
        onPointerLeave={() => {
          px.set(0.5);
          py.set(0.5);
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
