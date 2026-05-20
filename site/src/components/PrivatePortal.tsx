import { motion } from "framer-motion";
import Magnetic from "./Magnetic";

const ease = [0.2, 0.9, 0.2, 1] as const;

export default function PrivatePortal() {
  return (
    <section id="portal" className="relative py-24 md:py-36 overflow-hidden">
      <div className="mx-auto max-w-[1500px] px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.1, ease }}
          className="relative glass-strong rounded-md overflow-hidden p-10 md:p-16"
        >
          <div className="aurora opacity-30" />

          <div className="relative grid md:grid-cols-12 gap-10 items-center">
            <div className="md:col-span-7">
              <div className="flex items-center gap-3 text-[11px] tracking-[0.4em] uppercase text-gold-300/80 mb-6">
                <Key />
                Trade &amp; Concierge Access
                <span className="px-2 py-0.5 rounded-full border border-gold-300/40 text-[9px] tracking-[0.3em] text-gold-300">
                  By Invitation
                </span>
              </div>
              <h2 className="font-serif text-4xl md:text-6xl leading-[0.95] tracking-tight max-w-[16ch]">
                A private floor, for <span className="gold-text italic">studios</span> and <span className="gold-text italic">families</span>.
              </h2>
              <p className="mt-8 text-white/60 leading-relaxed font-light max-w-xl">
                Trade pricing, full material library access, technical drawings, encrypted document vault, and direct line to the head of atelier. Issued exclusively on introduction.
              </p>

              <ul className="mt-10 grid grid-cols-2 md:grid-cols-3 gap-4 text-[11px] tracking-[0.3em] uppercase text-white/65">
                <li className="glass rounded-full px-4 py-2 text-center">Trade pricing</li>
                <li className="glass rounded-full px-4 py-2 text-center">CAD &amp; tech drawings</li>
                <li className="glass rounded-full px-4 py-2 text-center">Encrypted vault</li>
                <li className="glass rounded-full px-4 py-2 text-center">Private viewings</li>
                <li className="glass rounded-full px-4 py-2 text-center">Bespoke quoting</li>
                <li className="glass rounded-full px-4 py-2 text-center">Head-of-atelier line</li>
              </ul>
            </div>

            <div className="md:col-span-5 relative">
              <div className="relative aspect-[4/5] rounded-md overflow-hidden border border-white/10">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(214,181,107,0.18),transparent_60%)]" />
                <div className="absolute inset-0 bg-gradient-to-br from-ink-700/40 via-ink-900/80 to-ink-900" />
                <div className="absolute inset-0 grain opacity-30" />

                <div className="relative h-full flex flex-col items-center justify-center text-center p-8">
                  <div className="relative">
                    <div className="absolute inset-0 rounded-full bg-gold-300/20 blur-2xl animate-glow-pulse" />
                    <div className="relative w-20 h-20 rounded-full border border-gold-300/40 grid place-items-center">
                      <Lock />
                    </div>
                  </div>

                  <div className="mt-6 text-[10px] tracking-[0.5em] uppercase text-gold-300/80">
                    Member Access
                  </div>
                  <p className="mt-3 font-serif italic text-white/85 max-w-xs">
                    Enter the access cipher issued by the atelier.
                  </p>

                  <div className="mt-8 w-full max-w-xs flex flex-col gap-3">
                    <input
                      type="text"
                      placeholder="VI · — — — — — —"
                      className="w-full bg-transparent border border-white/15 focus:border-gold-300 rounded-full text-center text-white py-3 text-sm tracking-[0.4em] uppercase outline-none transition"
                    />
                    <Magnetic strength={0.18} className="self-stretch">
                      <button className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-gold-300 text-ink-900 hover:bg-gold-200 transition text-[11px] tracking-[0.3em] uppercase font-medium">
                        Enter portal
                      </button>
                    </Magnetic>
                    <a
                      href="#concierge"
                      className="text-[10px] tracking-[0.35em] uppercase text-white/55 hover:text-white fancy-link self-center"
                    >
                      Request introduction
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Key() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" className="text-gold-300">
      <circle cx="8" cy="15" r="4" stroke="currentColor" strokeWidth="1.6" />
      <path d="M11 12L20 3M17 6l2 2M14 9l2 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function Lock() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="text-gold-300">
      <rect x="5" y="11" width="14" height="9" rx="2" stroke="currentColor" strokeWidth="1.4" />
      <path d="M8 11V8a4 4 0 018 0v3" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="12" cy="15.5" r="1.2" fill="currentColor" />
    </svg>
  );
}
