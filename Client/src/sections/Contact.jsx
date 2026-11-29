import { useRef, useState } from "react";
import { motion } from "motion/react";
import { Copy, Mail, Send } from "lucide-react";
import emailjs from "@emailjs/browser";
import Magnetic from "../components/Magnetic";
import { SocialIcon } from "../components/TechIcon";
import { Reveal, Stagger, StaggerItem } from "../components/Reveal";
import { site, socials } from "../data/data";

function Field({ label, name, type = "text", textarea = false }) {
  const Tag = textarea ? "textarea" : "input";
  return (
    <div className="relative">
      <Tag
        id={name}
        name={name}
        type={textarea ? undefined : type}
        rows={textarea ? 4 : undefined}
        required
        placeholder=" "
        className="peer w-full resize-none rounded-2xl border border-line/10 bg-page/60 px-5 pb-3 pt-7 text-fg outline-none transition-colors focus:border-vio"
      />
      <label
        htmlFor={name}
        className="pointer-events-none absolute left-5 top-2.5 origin-left text-xs text-muted transition-all duration-300 ease-out peer-placeholder-shown:top-[1.15rem] peer-placeholder-shown:text-base peer-focus:top-2.5 peer-focus:text-xs peer-focus:text-vio"
      >
        {label}
      </label>
    </div>
  );
}

export default function Contact({ notify }) {
  const form = useRef(null);
  const [sending, setSending] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      notify("Email copied to clipboard");
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  // EmailJS keys come from .env (VITE_SERVICE_ID, VITE_TEMPLATE_ID, VITE_PUBLIC_KEY)
  const submit = (e) => {
    e.preventDefault();
    setSending(true);
    emailjs
      .sendForm(import.meta.env.VITE_SERVICE_ID, import.meta.env.VITE_TEMPLATE_ID, form.current, import.meta.env.VITE_PUBLIC_KEY)
      .then(() => {
        notify("Message sent. I'll get back to you soon!");
        form.current.reset();
      })
      .catch(() => notify("Couldn't send. Please email me directly."))
      .finally(() => setSending(false));
  };

  return (
    <section id="contact" className="section-y relative overflow-hidden">
      <div aria-hidden className="blob-a absolute left-1/2 top-0 -z-10 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-vio/20 blur-[140px]" />
      <div className="container-x">
        <Reveal as="p" className="eyebrow mb-6 flex items-center gap-3">
          <span className="h-px w-8 bg-gradient-signature" /> Contact
        </Reveal>
        <Reveal as="h2" className="group max-w-5xl text-[clamp(2.75rem,8vw,7.5rem)] font-bold leading-[0.95] tracking-[-0.035em]">
          <span className="bg-[linear-gradient(135deg,#7C5CFF,#00E5FF,#FF4D8D,rgb(var(--fg))_70%,rgb(var(--fg)))] bg-[length:300%_100%] bg-right bg-clip-text text-transparent transition-[background-position] duration-1000 ease-out group-hover:bg-left">
            Let&apos;s build something together.
          </span>
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <Stagger className="flex flex-col gap-8 lg:col-span-5">
            <StaggerItem as="p" className="max-w-md text-lg text-muted">
              Hiring, collaborating, or just want to talk MERN, cloud or GenAI? My inbox is open.
            </StaggerItem>
            <StaggerItem className="card flex items-center justify-between gap-4 p-4 pl-6">
              <a href={`mailto:${site.email}`} className="flex min-w-0 items-center gap-3 hover:text-aqua">
                <Mail size={18} className="shrink-0 text-vio" />
                <span className="truncate">{site.email}</span>
              </a>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={copyEmail}
                aria-label="Copy email address"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line/10 transition-colors hover:border-aqua hover:text-aqua"
              >
                <Copy size={16} />
              </motion.button>
            </StaggerItem>
            <StaggerItem as="ul" className="flex flex-wrap gap-3">
              {socials.map((s) => (
                <li key={s.label}>
                  <Magnetic strength={0.5}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="grid h-14 w-14 place-items-center rounded-full border border-line/10 bg-surface transition-colors duration-300 hover:border-hot hover:bg-hot hover:text-white"
                    >
                      <SocialIcon name={s.icon} className="h-5 w-5" />
                    </a>
                  </Magnetic>
                </li>
              ))}
            </StaggerItem>
          </Stagger>

          <Reveal className="lg:col-span-7">
            <form ref={form} onSubmit={submit} className="card grid gap-4 p-5 sm:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Your name" name="user_name" />
                <Field label="Email address" name="user_email" type="email" />
              </div>
              <Field label="Tell me about your project" name="message" textarea />
              <Magnetic className="mt-2 justify-self-start" strength={0.25}>
                <button
                  type="submit"
                  disabled={sending}
                  className="group inline-flex min-h-14 items-center gap-3 rounded-full bg-gradient-signature px-8 font-medium text-white transition-transform active:scale-95 disabled:opacity-60"
                >
                  {sending ? "Sending…" : "Send message"}
                  <Send size={18} className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                </button>
              </Magnetic>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
