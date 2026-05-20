import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

// TODO(vi): Replace with REAL VI Furniture history milestones and dates.
// All entries below are editorial placeholder — verify with client before shipping.
const ENTRIES = [
  {
    year: "2021",
    title: "A workshop",
    body: "Three benches, two masters, one floor. The first VI commission is sketched and delivered to a private residence in Beirut.",
  },
  {
    year: "2022",
    title: "A name",
    body: "VI becomes a verified atelier. The first heirloom-grade collection is photographed and quietly archived — not advertised.",
  },
  {
    year: "2023",
    title: "A library",
    body: "Material provenance opens — single-tree timber, hand-poured brass, honed travertine. The library is logged and stamped.",
  },
  {
    year: "2024",
    title: "A practice",
    body: "Lead times extend to fourteen weeks. Commissions are accepted by introduction. The atelier doubles in master craftspeople.",
  },
  {
    year: "2025",
    title: "An archive",
    body: "Two hundred frames captured. A growing collection of legacy pieces, each one numbered, each one with aftercare for life.",
  },
];

const ease = [0.2, 0.9, 0.2, 1] as const;

export default function Heritage() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const lineH = useTransform(scrollYProgress, [0.05, 0.95], ["0%", "100%"]);

  return (
    <section id="heritage" className="relative py-24 md:py-36">
      <div className="mx-auto max-w-[1500px] px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-3 text-[11px] tracking-[0.4em] uppercase text-gold-300/80 mb-6">
              <span className="w-10 h-px bg-gold-300/60" />
              The Heritage
            </div>
            <h2 className="font-serif text-5xl md:text-7xl leading-[0.95] tracking-tight max-w-[14ch]">
              A house, by <span className="gold-text italic">degrees</span>.
            </h2>
          </div>
          <p className="text-white/55 text-sm tracking-wide max-w-md font-light">
            A short chronology — for those who recognise that legacy is composed slowly.
          </p>
        </div>

        <div ref={ref} className="relative grid md:grid-cols-12 gap-x-10">
          <div className="hidden md:block md:col-span-1 relative">
            <div className="absolute top-0 bottom-0 left-3 w-px bg-white/8" />
            <motion.div
              style={{ height: lineH }}
              className="absolute top-0 left-3 w-px bg-gradient-to-b from-gold-300 via-gold-300/60 to-transparent"
            />
          </div>

          <ol className="md:col-span-11 space-y-16">
            {ENTRIES.map((entry, i) => (
              <motion.li
                key={entry.year}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, ease, delay: 0.04 * i }}
                className="grid md:grid-cols-12 gap-6 md:gap-10"
              >
                <div className="md:col-span-3 relative">
                  <div className="hidden md:block absolute -left-7 top-2 w-3 h-3 rotate-45 border border-gold-300/70 bg-ink-900" />
                  <div className="font-serif text-6xl md:text-7xl gold-text leading-none">
                    {entry.year}
                  </div>
                </div>
                <div className="md:col-span-9">
                  <h3 className="font-serif italic text-2xl md:text-3xl text-white mb-3">{entry.title}</h3>
                  <p className="text-white/60 leading-relaxed font-light max-w-2xl">{entry.body}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
