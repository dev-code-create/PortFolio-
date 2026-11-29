import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { Mail, Phone, Linkedin, Github, Instagram } from "lucide-react";
import emailjs from "@emailjs/browser";
import { Petals } from "../sections/Decor";

const fieldCls =
  "w-full border-0 border-b border-washi/25 bg-transparent py-3 text-lg text-washi outline-none transition placeholder:text-washi/35 focus:border-shu";

// Seal-stamp button that gently follows the pointer.
function Magnetic({ children, ...props }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15 });
  const sy = useSpring(y, { stiffness: 200, damping: 15 });
  return (
    <motion.button
      {...props}
      style={{ x: sx, y: sy }}
      whileTap={{ scale: 0.92, rotate: -3 }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * 0.3);
        y.set((e.clientY - (r.top + r.height / 2)) * 0.3);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.button>
  );
}

const socials = [
  { i: <Mail size={20} />, h: "mailto:ayushkankale04@gmail.com", l: "Email" },
  { i: <Phone size={20} />, h: "tel:+919284582601", l: "Phone" },
  { i: <Linkedin size={20} />, h: "https://linkedin.com/in/ayush-kankale", l: "LinkedIn" },
  { i: <Github size={20} />, h: "https://github.com/dev-code-create", l: "GitHub" },
  { i: <Instagram size={20} />, h: "https://instagram.com/ayush_kankale", l: "Instagram" },
];

export default function Contact() {
  const form = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  // Vite exposes env vars prefixed with VITE_ (process.env is undefined in the browser).
  const sendEmail = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    emailjs
      .sendForm(import.meta.env.VITE_SERVICE_ID, import.meta.env.VITE_TEMPLATE_ID, form.current, import.meta.env.VITE_PUBLIC_KEY)
      .then(() => {
        setStatus("success");
        form.current.reset();
      })
      .catch(() => setStatus("error"))
      .finally(() => {
        setIsSubmitting(false);
        setTimeout(() => setStatus(null), 5000);
      });
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-ink px-6 py-32 text-washi md:px-12">
      {/* rising sun */}
      <motion.div
        aria-hidden
        initial={{ y: 200, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute -right-32 top-16 h-[34rem] w-[34rem] rounded-full bg-shu shadow-[0_0_160px_40px_rgba(200,55,29,.35)] md:right-10"
      />
      <Petals count={10} />

      <div className="relative mx-auto grid max-w-7xl gap-16 lg:grid-cols-2">
        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.45em] text-kin">連絡 · Contact</p>
          <motion.h2
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="font-serif text-6xl font-semibold leading-[0.98] md:text-8xl"
          >
            It starts with a <em className="text-sakura">conversation.</em>
          </motion.h2>
          <p className="mt-8 max-w-md text-lg text-washi/75">
            A project, a collaboration or just a hello. Every journey begins with a single step.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            {socials.map((s) => (
              <a
                key={s.l}
                href={s.h}
                aria-label={s.l}
                target={s.h.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="flex h-12 w-12 items-center justify-center border border-washi/30 bg-ink/60 backdrop-blur transition hover:border-shu hover:bg-shu"
              >
                {s.i}
              </a>
            ))}
          </div>
        </div>

        <form ref={form} onSubmit={sendEmail} className="flex flex-col gap-6 self-end bg-ink/70 p-6 backdrop-blur-md md:p-10">
          <input className={fieldCls} type="text" name="user_name" placeholder="Your name" required />
          <input className={fieldCls} type="email" name="user_email" placeholder="Your email" required />
          <textarea className={fieldCls} rows="3" name="message" placeholder="Tell me about your quest" required />
          <Magnetic
            type="submit"
            disabled={isSubmitting}
            className="mt-4 flex items-center gap-3 self-start bg-shu px-8 py-4 text-sm font-bold uppercase tracking-[0.3em] text-washi disabled:opacity-50"
          >
            <span className="font-serif text-xl">送</span>
            {isSubmitting ? "Sending…" : "Send message"}
          </Magnetic>
          {status === "success" && <p className="font-medium text-sakura">Message sent. Arigatō!</p>}
          {status === "error" && <p className="font-medium text-shu">Something went wrong. Please try again.</p>}
        </form>
      </div>
    </section>
  );
}
