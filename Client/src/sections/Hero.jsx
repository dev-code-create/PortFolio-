import { motion } from "motion/react";
import { ArrowDownRight, Download, MapPin } from "lucide-react";
import ParticleField from "../components/ParticleField";
import Magnetic from "../components/Magnetic";
import { ease } from "../components/Reveal";
import { site } from "../data/data";
import { useTypewriter } from "../hooks/useTypewriter";
import { scrollToTarget } from "../hooks/useLenis";

// Signature gradient sampled per letter (background-clip:text breaks on transformed children).
const stops = [[124, 92, 255], [0, 229, 255], [255, 77, 141]];
function gradientAt(t) {
  const seg = t < 0.5 ? 0 : 1;
  const k = (t - seg * 0.5) * 2;
  const [a, b] = [stops[seg], stops[seg + 1]];
  return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(",")})`;
}

// Splits text into per-letter spans; words stay unbroken so lines wrap cleanly.
function Letters({ text, start = 0, gradient = false }) {
  let n = start;
  const total = text.replace(/ /g, "").length;
  let local = 0;
  return text.split(" ").map((word, wi) => (
    <span key={wi} className="inline-block whitespace-nowrap">
      {word.split("").map((ch, ci) => {
        const i = n++;
        const color = gradient ? gradientAt(total > 1 ? local++ / (total - 1) : 0) : undefined;
        return (
          <span key={ci} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
            <motion.span
              className="inline-block"
              style={color ? { color } : undefined}
              initial={{ y: "110%", rotate: 8 }}
              animate={{ y: "0%", rotate: 0 }}
              transition={{ duration: 0.9, ease, delay: 0.15 + i * 0.03 }}
            >
              {ch}
            </motion.span>
          </span>
        );
      })}
      {" "}
    </span>
  ));
}

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, ease, delay },
});

export default function Hero() {
  const role = useTypewriter(site.roles);

  return (
    <section id="top" className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-24 pt-32">
      {/* aurora blobs + interactive constellation */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="blob-a absolute -left-[10%] top-[5%] h-[45vmax] w-[45vmax] rounded-full bg-vio/30 blur-[120px]" />
        <div className="blob-b absolute -right-[10%] top-[30%] h-[40vmax] w-[40vmax] rounded-full bg-aqua/20 blur-[120px]" />
        <div className="blob-a absolute bottom-[-20%] left-[30%] h-[30vmax] w-[30vmax] rounded-full bg-hot/15 blur-[120px]" />
        <ParticleField className="absolute inset-0" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgb(var(--page))_100%)]" />
      </div>

      <div className="container-x">
        <motion.p {...fadeUp(0.1)} className="mb-8 inline-flex items-center gap-2 rounded-full border border-line/10 bg-surface/50 px-4 py-2 text-sm text-muted backdrop-blur">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-aqua opacity-75 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-aqua" />
          </span>
          {site.status}
          <span className="text-line/20">·</span>
          <MapPin size={14} /> {site.location}
        </motion.p>

        <h1 className="max-w-5xl text-[clamp(2.6rem,7.2vw,6.8rem)] font-bold leading-[0.98] tracking-[-0.035em]" aria-label="Hi, I'm Ayush — I build full-stack products">
          <span aria-hidden>
            <Letters text="Hi, I'm Ayush —" />
            <br className="hidden sm:block" />
            <Letters text="I build" start={12} />
            <Letters text="full-stack products" start={18} gradient />
          </span>
        </h1>

        <motion.p {...fadeUp(1)} className="mt-8 flex min-h-8 items-center gap-3 font-mono text-lg text-muted sm:text-xl">
          <span className="text-aqua">&gt;</span>
          <span className="text-fg">{role}</span>
          <span className="caret -ml-2 inline-block h-6 w-[2px] bg-vio" aria-hidden />
          <span className="sr-only">MERN Developer, Cloud Enthusiast, GenAI Builder</span>
        </motion.p>

        <motion.div {...fadeUp(1.15)} className="mt-12 flex flex-wrap items-center gap-4">
          <Magnetic>
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget("#projects");
              }}
              className="group relative inline-flex min-h-14 items-center gap-3 overflow-hidden rounded-full bg-gradient-signature px-8 font-medium text-white shadow-[0_10px_40px_-10px_rgb(124_92_255/0.8)] transition-transform active:scale-95"
            >
              View Work
              <ArrowDownRight className="h-5 w-5 transition-transform duration-300 group-hover:rotate-[-45deg]" />
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href={site.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-14 items-center gap-3 rounded-full border border-line/15 bg-surface/40 px-8 font-medium backdrop-blur transition-colors hover:border-hot hover:text-hot active:scale-95"
            >
              Download Resume
              <Download className="h-5 w-5 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
          </Magnetic>
        </motion.div>
      </div>

      {/* scroll indicator */}
      <motion.button
        {...fadeUp(1.4)}
        onClick={() => scrollToTarget("#about")}
        aria-label="Scroll to About"
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-muted"
      >
        <span className="flex h-11 w-7 justify-center rounded-full border-2 border-line/20 pt-2">
          <motion.span
            className="h-2 w-1 rounded-full bg-gradient-signature"
            animate={{ y: [0, 14, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll</span>
      </motion.button>
    </section>
  );
}
