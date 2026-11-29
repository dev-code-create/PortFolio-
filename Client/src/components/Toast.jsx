import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

export default function Toast({ message }) {
  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-[90] flex justify-center px-4">
      <AnimatePresence>
        {message && (
          <motion.div
            key={message}
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            className="card flex items-center gap-3 px-5 py-3 text-sm shadow-2xl shadow-vio/20"
          >
            <CheckCircle2 className="h-5 w-5 text-aqua" />
            {message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
