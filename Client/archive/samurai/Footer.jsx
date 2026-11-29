const pages = [
  { l: "Work", h: "#work" },
  { l: "Process", h: "#process" },
  { l: "About", h: "#about" },
  { l: "Contact", h: "#contact" },
];
const socials = [
  { l: "GitHub", h: "https://github.com/dev-code-create" },
  { l: "LinkedIn", h: "https://linkedin.com/in/ayush-kankale" },
  { l: "Instagram", h: "https://instagram.com/ayush_kankale" },
  { l: "X / Twitter", h: "https://x.com/AyushKanka74608" },
];

export default function Footer() {
  return (
    <footer className="border-t border-washi/10 bg-ink px-6 pb-10 pt-20 text-washi md:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-14 items-center justify-center rounded-md bg-shu font-serif text-3xl font-extrabold">侍</span>
              <span className="font-serif text-3xl font-semibold">Ayush Kankale</span>
            </div>
            <a href="mailto:ayushkankale04@gmail.com" className="mt-6 inline-block text-washi/70 hover:text-shu">
              ayushkankale04@gmail.com
            </a>
          </div>
          {[
            { t: "Pages", items: pages },
            { t: "Social", items: socials },
          ].map((col) => (
            <div key={col.t}>
              <p className="mb-4 text-xs uppercase tracking-[0.4em] text-shu">{col.t}</p>
              <ul className="space-y-2">
                {col.items.map((i) => (
                  <li key={i.l}>
                    <a
                      href={i.h}
                      target={i.h.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="text-washi/70 transition hover:text-washi"
                    >
                      {i.l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 select-none overflow-hidden font-serif text-[17vw] font-extrabold leading-none text-washi/[0.05]">
          侍 AYUSH
        </div>

        <div className="mt-6 flex flex-col justify-between gap-4 border-t border-washi/10 pt-6 text-sm text-washi/50 md:flex-row">
          <span>© {new Date().getFullYear()} Ayush Kankale</span>
          <span>Designed & developed with 心</span>
          <a href="#top" className="hover:text-shu">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
