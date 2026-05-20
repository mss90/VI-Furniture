import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const LINKS: [string, string][] = [
  ["Tableau", "#tableau"],
  ["Collection", "#collection"],
  ["Forms", "#forms"],
  ["Materials", "#materials"],
  ["Heritage", "#heritage"],
  ["Lookbook", "#lookbook"],
  ["Portal", "#portal"],
  ["Concierge", "#concierge"],
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.2, 0.9, 0.2, 1], delay: 0.2 }}
        className="fixed top-0 left-0 right-0 z-50"
      >
        <div className="mx-auto max-w-[1500px] px-5 md:px-10 py-4 md:py-5 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-gold-300/30 blur-md group-hover:blur-lg transition-all" />
              <div className="relative w-9 h-9 rounded-full border border-gold-300/40 grid place-items-center font-display font-semibold text-gold-200 text-sm tracking-widest">
                VI
              </div>
            </div>
            <div className="leading-none">
              <div className="font-display text-[12px] md:text-[13px] tracking-[0.35em] text-white/90">
                VI&nbsp;FURNITURE
              </div>
              <div className="text-[9px] md:text-[10px] tracking-[0.4em] text-gold-300/70 mt-1">EST. ATELIER</div>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-[11px] tracking-[0.3em] uppercase text-white/70">
            {LINKS.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className={`fancy-link hover:text-white ${label === "Portal" ? "text-gold-300/90" : ""}`}
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="https://instagram.com/vi_furniture"
              target="_blank"
              rel="noreferrer"
              className="group relative hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-full glass-strong text-[11px] tracking-[0.3em] uppercase text-white/90 hover:text-white transition"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-gold-300 animate-glow-pulse" />
              Visit
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="md:hidden relative w-10 h-10 rounded-full glass-strong grid place-items-center"
            >
              <span
                className={`absolute block h-px w-5 bg-gold-300 transition-transform ${open ? "rotate-45" : "-translate-y-1.5"}`}
              />
              <span
                className={`absolute block h-px w-5 bg-gold-300 transition-opacity ${open ? "opacity-0" : ""}`}
              />
              <span
                className={`absolute block h-px w-5 bg-gold-300 transition-transform ${open ? "-rotate-45" : "translate-y-1.5"}`}
              />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="md:hidden fixed inset-0 z-40 bg-ink-900/97 backdrop-blur-2xl"
          >
            <div className="aurora opacity-25" />
            <div className="relative h-full flex flex-col">
              <div className="h-20" />
              <nav className="flex-1 flex flex-col items-center justify-center gap-5 px-8 py-10 overflow-y-auto">
                {LINKS.map(([label, href], i) => (
                  <motion.a
                    key={href}
                    href={href}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.05 * i }}
                    className={`font-serif italic text-3xl ${label === "Portal" ? "gold-text" : "text-white/85"}`}
                  >
                    {label}
                  </motion.a>
                ))}
                <motion.a
                  href="https://instagram.com/vi_furniture"
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.05 * LINKS.length }}
                  className="mt-6 inline-flex items-center gap-2 px-5 py-2 rounded-full glass-strong text-[11px] tracking-[0.3em] uppercase text-white/90"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-300 animate-glow-pulse" />
                  @vi_furniture
                </motion.a>
              </nav>
              <div className="text-center text-[10px] tracking-[0.4em] uppercase text-white/35 pb-8">
                Sin El Fil · Beirut · By appointment only
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
