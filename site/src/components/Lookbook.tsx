import { motion } from "framer-motion";
import Tilt from "./Tilt";
import Magnetic from "./Magnetic";

const ease = [0.2, 0.9, 0.2, 1] as const;

// TODO(vi): Volume titles, seasons, and page counts are PLACEHOLDER.
// Swap with real collection/lookbook editions, or remove this section if no lookbook exists yet.
const VOLUMES = [
  {
    vol: "I",
    title: "The Resting House",
    season: "Spring · 2024",
    pages: "84",
    tone: "from-[#3d2a18] to-[#0e0805]",
  },
  {
    vol: "II",
    title: "Long Rooms",
    season: "Autumn · 2024",
    pages: "112",
    tone: "from-[#2a2417] to-[#0a0905]",
  },
  {
    vol: "III",
    title: "Composed Silence",
    season: "Winter · 2025",
    pages: "96",
    tone: "from-[#1f1b14] to-[#070605]",
  },
];

export default function Lookbook() {
  return (
    <section id="lookbook" className="relative py-24 md:py-36">
      <div className="mx-auto max-w-[1500px] px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-3 text-[11px] tracking-[0.4em] uppercase text-gold-300/80 mb-6">
              <span className="w-10 h-px bg-gold-300/60" />
              The Lookbook
            </div>
            <h2 className="font-serif text-5xl md:text-7xl leading-[0.95] tracking-tight max-w-[14ch]">
              Three <span className="gold-text italic">volumes</span>.
            </h2>
          </div>
          <p className="text-white/55 text-sm tracking-wide max-w-md font-light">
            Editorial editions, printed in small runs and shared on request. Digital editions available below.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {VOLUMES.map((v, i) => (
            <motion.article
              key={v.vol}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 1, ease, delay: i * 0.08 }}
            >
              <Tilt max={9} className="rounded-md overflow-hidden">
                <div
                  className={`relative aspect-[3/4] flex flex-col justify-between p-8 bg-gradient-to-br ${v.tone}`}
                >
                  <div
                    className="absolute inset-0 opacity-70 pointer-events-none mix-blend-screen"
                    style={{
                      background: `radial-gradient(420px circle at var(--mx,50%) var(--my,50%), rgba(214,181,107,0.22), transparent 50%)`,
                    }}
                  />
                  <div className="absolute inset-0 grain opacity-20 pointer-events-none" />

                  <div className="relative flex items-start justify-between">
                    <div className="text-[10px] tracking-[0.5em] uppercase text-white/70">Volume</div>
                    <div className="font-serif italic text-7xl gold-text leading-none">{v.vol}</div>
                  </div>

                  <div className="relative">
                    <div className="font-serif text-2xl md:text-3xl text-white leading-tight">
                      {v.title}
                    </div>
                    <div className="hairline my-4 max-w-[6rem]" />
                    <div className="flex items-center justify-between text-[10px] tracking-[0.35em] uppercase text-white/55">
                      <span>{v.season}</span>
                      <span>{v.pages} pages</span>
                    </div>
                    <div className="mt-5">
                      <Magnetic strength={0.18}>
                        <button className="group inline-flex items-center gap-3 pl-4 pr-1 py-1 rounded-full border border-gold-300/40 hover:border-gold-300 transition">
                          <span className="text-[10px] tracking-[0.3em] uppercase text-white/85">Request volume</span>
                          <span className="w-7 h-7 rounded-full bg-gold-300 text-ink-900 grid place-items-center group-hover:translate-x-0.5 transition">
                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
                              <path d="M12 4v14m0 0l-5-5m5 5l5-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </span>
                        </button>
                      </Magnetic>
                    </div>
                  </div>
                </div>
              </Tilt>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
