import { motion } from "framer-motion";
import Tilt from "./Tilt";

const ease = [0.2, 0.9, 0.2, 1] as const;

// TODO(vi): Origins (Loire France, Pennsylvania USA, Tivoli Italy, Birmingham UK) are
// PLACEHOLDER. Replace with VI's actual material sources before shipping.
const MATERIALS = [
  {
    name: "European Oak",
    origin: "Loire, France",
    note: "Single-tree provenance. Hand-rubbed, oiled to depth.",
    gradient: "linear-gradient(135deg, #6b4a2b 0%, #2a1b10 100%)",
    accent: "linear-gradient(135deg, rgba(214,181,107,0.4) 0%, transparent 60%)",
  },
  {
    name: "American Walnut",
    origin: "Pennsylvania, USA",
    note: "Quartersawn. Tight grain, deep chocolate signature.",
    gradient: "linear-gradient(135deg, #3a241a 0%, #120906 100%)",
    accent: "linear-gradient(135deg, rgba(184,120,80,0.45) 0%, transparent 60%)",
  },
  {
    name: "Travertine",
    origin: "Tivoli, Italy",
    note: "Honed silver-white. Cross-cut for veining symmetry.",
    gradient: "linear-gradient(135deg, #c8b89b 0%, #6c5d4a 100%)",
    accent: "linear-gradient(135deg, rgba(255,245,210,0.35) 0%, transparent 60%)",
  },
  {
    name: "Patinated Brass",
    origin: "Birmingham, UK",
    note: "Mill-finished, hand-aged. Develops character over decades.",
    gradient: "linear-gradient(135deg, #b8923f 0%, #4a3a18 100%)",
    accent: "linear-gradient(135deg, rgba(255,225,150,0.5) 0%, transparent 60%)",
  },
];

export default function Materials() {
  return (
    <section id="materials" className="relative py-24 md:py-36">
      <div className="mx-auto max-w-[1500px] px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-3 text-[11px] tracking-[0.4em] uppercase text-gold-300/80 mb-6">
              <span className="w-10 h-px bg-gold-300/60" />
              The Library
            </div>
            <h2 className="font-serif text-5xl md:text-7xl leading-[0.95] tracking-tight max-w-[14ch]">
              Selected by <span className="gold-text italic">grain</span>.
            </h2>
          </div>
          <p className="text-white/55 text-sm tracking-wide max-w-md font-light">
            Every material in the VI library is logged, photographed and traceable to its origin.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {MATERIALS.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.9, ease, delay: i * 0.06 }}
            >
              <Tilt max={10} className="rounded-md overflow-hidden">
                <div
                  className="relative aspect-[3/4] p-6 flex flex-col justify-between rounded-md overflow-hidden"
                  style={{ background: m.gradient }}
                >
                  {/* shimmer overlay tracking cursor */}
                  <div
                    className="absolute inset-0 opacity-80 pointer-events-none mix-blend-screen"
                    style={{
                      background: `radial-gradient(420px circle at var(--mx,50%) var(--my,50%), rgba(255,255,255,0.18), transparent 50%)`,
                    }}
                  />
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{ background: m.accent, mixBlendMode: "screen" }}
                  />
                  <div className="absolute inset-0 grain opacity-20 pointer-events-none" />

                  <div className="relative">
                    <span className="text-[10px] tracking-[0.4em] uppercase text-white/80 glass px-2.5 py-1 rounded-full">
                      №&nbsp;{String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="relative">
                    <div className="font-serif text-xl md:text-2xl text-white leading-tight">
                      {m.name}
                    </div>
                    <div className="mt-1 text-[10px] tracking-[0.35em] uppercase text-white/70">
                      {m.origin}
                    </div>
                    <div className="mt-4 text-xs text-white/65 font-light leading-relaxed">
                      {m.note}
                    </div>
                  </div>
                </div>
              </Tilt>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
