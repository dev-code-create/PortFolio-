import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import emailjs from "@emailjs/browser";
import { links } from "../data/projects";

function Magnetic({ children, className, ...props }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 14 });
  const sy = useSpring(y, { stiffness: 180, damping: 14 });
  return (
    <motion.a
      {...props}
      className={className}
      style={{ x: sx, y: sy }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * 0.35);
        y.set((e.clientY - (r.top + r.height / 2)) * 0.35);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.a>
  );
}

const field =
  "w-full border-0 border-b border-ink/30 bg-transparent py-3 text-lg text-ink outline-none transition placeholder:text-ink/45 focus:border-ink";

export default function Contact() {
  const form = useRef();
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${links.email}`;
    }
  };

  // Vite exposes env vars prefixed with VITE_.
  const send = (e) => {
    e.preventDefault();
    setSending(true);
    emailjs
      .sendForm(import.meta.env.VITE_SERVICE_ID, import.meta.env.VITE_TEMPLATE_ID, form.current, import.meta.env.VITE_PUBLIC_KEY)
      .then(() => {
        setStatus("success");
        form.current.reset();
      })
      .catch(() => setStatus("error"))
      .finally(() => {
        setSending(false);
        setTimeout(() => setStatus(null), 5000);
      });
  };

  return (
    <section id="contact" className="rounded-t-[2.5rem] bg-brand px-6 py-28 text-ink md:px-10">
      <p className="font-mono text-xs uppercase tracking-widest opacity-60">(Contact)</p>

      <div className="mt-8 flex flex-col gap-12 lg:flex-row lg:items-end lg:justify-between">
        <h2 className="text-[clamp(3.5rem,10vw,10rem)] font-semibold leading-[0.88] tracking-[-0.04em]">
          Let&apos;s build
          <br />
          something <em className="font-serif font-normal">great.</em>
        </h2>
        <Magnetic
          href={`mailto:${links.email}`}
          className="flex h-40 w-40 shrink-0 items-center justify-center rounded-full bg-ink text-center text-sm font-medium uppercase tracking-widest text-fg md:h-48 md:w-48"
        >
          Write me <ArrowUpRight size={18} className="ml-1" />
        </Magnetic>
      </div>

      <div className="mt-20 grid gap-16 border-t border-ink/20 pt-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="mb-3 font-mono text-xs uppercase tracking-widest opacity-60">Email</p>
          <button onClick={copy} className="group flex min-h-11 items-center gap-3 text-left text-xl font-medium md:text-2xl">
            {links.email}
            {copied ? <Check size={18} /> : <Copy size={18} className="opacity-50 transition group-hover:opacity-100" />}
          </button>
          <span aria-live="polite" className="mt-1 block font-mono text-xs opacity-60">
            {copied ? "Copied to clipboard" : "Click to copy"}
          </span>
        </div>

        <form ref={form} onSubmit={send} className="grid gap-8 lg:col-span-7 lg:col-start-6">
          <div className="grid gap-8 md:grid-cols-2">
            <label className="block">
              <span className="font-mono text-xs uppercase tracking-widest opacity-60">Name</span>
              <input className={field} type="text" name="user_name" placeholder="Your name" required />
            </label>
            <label className="block">
              <span className="font-mono text-xs uppercase tracking-widest opacity-60">Email</span>
              <input className={field} type="email" name="user_email" placeholder="you@company.com" required />
            </label>
          </div>
          <label className="block">
            <span className="font-mono text-xs uppercase tracking-widest opacity-60">Message</span>
            <textarea className={field} rows="3" name="message" placeholder="Tell me about your project" required />
          </label>
          <div className="flex items-center gap-6">
            <button
              type="submit"
              disabled={sending}
              className="group flex min-h-12 items-center gap-2 rounded-full bg-ink px-7 text-sm font-medium uppercase tracking-widest text-fg transition disabled:opacity-50"
            >
              {sending ? "Sending…" : "Send message"}
              <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </button>
            <span aria-live="polite" className="text-sm font-medium">
              {status === "success" && "Message sent — thank you!"}
              {status === "error" && "Something went wrong. Please try again."}
            </span>
          </div>
        </form>
      </div>
    </section>
  );
}
