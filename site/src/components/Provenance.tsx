import { motion } from "framer-motion";
import Counter from "./Counter";

const ease = [0.2, 0.9, 0.2, 1] as const;

// TODO(vi): All four pillars and the ledger numbers (artisan count, aftercare cases,
// trees sourced, carbon offset tCO2e) are PLACEHOLDER. Replace with real figures
// from VI's atelier records before shipping to the client.
const PILLARS = [
  {
    n: 1,
    title: "Single-tree provenance",
    body:
      "We commission every component from a single tree where possible — eliminating mismatched grain and disposable surplus.",
  },
  {
    n: 2,
    title: "A bench of masters",
    body:
      "Twelve permanent artisans hold the floor. Fair, decade-long contracts. Apprenticeships funded internally.",
  },
  {
    n: 3,
    title: "Lifetime aftercare",
    body:
      "Every piece is registered. Refinishing, joinery and reupholstery are offered to the original commissioner for life.",
  },
  {
    n: 4,
    title: "Carbon-aware logistics",
    body:
      "Bulk-rail shipping where viable. White-glove last-mile is offset. We do not airfreight unless asked.",
  },
];

export default function Provenance() {
  return (
    <section id="provenance" className="relative py-24 md:py-36 overflow-hidden">
      <div className="aurora opacity-20" />

      <div className="relative mx-auto max-w-[1500px] px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-3 text-[11px] tracking-[0.4em] uppercase text-gold-300/80 mb-6">
              <span className="w-10 h-px bg-gold-300/60" />
              Provenance · Legacy
            </div>
            <h2 className="font-serif text-5xl md:text-7xl leading-[0.95] tracking-tight max-w-[15ch]">
              The <span className="gold-text italic">long</span> view.
            </h2>
          </div>
          <p className="text-white/55 text-sm tracking-wide max-w-md font-light">
            Furniture that outlasts a household. A practice that outlasts a season.
          </p>
        </div>

        <div className="grid md:grid-cols-12 gap-10 md:gap-14">
          <ul className="md:col-span-8 space-y-10">
            {PILLARS.map((p, i) => (
              <motion.li
                key={p.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.9, ease, delay: i * 0.04 }}
                className="grid grid-cols-12 gap-6 items-start"
              >
                <div className="col-span-2 font-display text-5xl text-gold-300/80">
                  {String(p.n).padStart(2, "0")}
                </div>
                <div className="col-span-10">
                  <h3 className="font-serif italic text-2xl md:text-3xl text-white mb-3">{p.title}</h3>
                  <p className="text-white/60 leading-relaxed font-light max-w-2xl">{p.body}</p>
                </div>
              </motion.li>
            ))}
          </ul>

          <motion.aside
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 1, ease, delay: 0.1 }}
            className="md:col-span-4 glass-strong rounded-md p-8 self-start sticky top-32"
          >
            <div className="text-[10px] tracking-[0.4em] uppercase text-gold-300/80 mb-6">
              Live atelier ledger
            </div>

            <div className="space-y-6">
              <Stat label="Years on the bench" value={<Counter to={5} />} unit="" />
              <Stat label="Master artisans" value={<Counter to={12} />} unit="" />
              <Stat label="Lifetime aftercare cases" value={<Counter to={143} />} unit="" />
              <Stat
                label="Trees, single-source"
                value={<Counter to={37} />}
                unit=""
              />
              <Stat
                label="Carbon offset (tCO₂e)"
                value={<Counter to={86} />}
                unit=""
              />
            </div>

            <div className="hairline my-8" />
            <p className="text-[11px] tracking-[0.25em] uppercase text-white/45 leading-relaxed">
              Audited annually. Full report available to verified clients.
            </p>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value, unit }: { label: string; value: React.ReactNode; unit?: string }) {
  return (
    <div className="flex items-end justify-between border-b border-white/5 pb-3">
      <div className="text-[10px] tracking-[0.3em] uppercase text-white/45">{label}</div>
      <div className="font-display text-3xl text-white tabular-nums">
        {value}
        {unit && <span className="text-base text-white/45 ml-1">{unit}</span>}
      </div>
    </div>
  );
}
