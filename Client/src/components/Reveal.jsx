import { motion } from "motion/react";

export const ease = [0.22, 1, 0.36, 1];

// Fade + slide up once, when scrolled into view.
export function Reveal({ children, className = "", delay = 0, y = 40, as = "div" }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease, delay }}
    >
      {children}
    </Tag>
  );
}

const group = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

// Children wrapped in <StaggerItem> reveal one after another (0.1s apart).
export function Stagger({ children, className = "", as = "div" }) {
  const Tag = motion[as];
  return (
    <Tag className={className} variants={group} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }}>
      {children}
    </Tag>
  );
}

export function StaggerItem({ children, className = "", as = "div" }) {
  const Tag = motion[as];
  return (
    <Tag className={className} variants={item}>
      {children}
    </Tag>
  );
}

export function SectionHeading({ eyebrow, title, accent, className = "" }) {
  return (
    <Stagger className={className}>
      <StaggerItem as="p" className="eyebrow mb-4 flex items-center gap-3">
        <span className="h-px w-8 bg-gradient-signature" />
        {eyebrow}
      </StaggerItem>
      <StaggerItem as="h2" className="text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl md:text-7xl">
        {title} {accent && <span className="text-gradient">{accent}</span>}
      </StaggerItem>
    </Stagger>
  );
}
