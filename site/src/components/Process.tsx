import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const STEPS = [
  {
    title: "Conversation",
    body: "An intimate brief. Architecture, intention, the life the piece will hold. Hours of listening before a single line is drawn.",
  },
  {
    title: "Composition",
    body: "Hand-sketched studies. A drawing is rendered into elevation, scale-checked against the room — not the catalogue.",
  },
  {
    title: "Material",
    body: "Single-tree timber, mill-finished brass, hand-honed marble. Each component selected and stamped against the commission.",
  },
  {
    title: "Atelier",
    body: "A bench of master joiners and finishers work in sequence. The piece is photographed at every stage and shared privately.",
  },
  {
    title: "Heirloom",
    body: "White-glove crating, on-site installation, and a numbered certificate. Aftercare is lifetime — by appointment.",
  },
];

const ease = [0.2, 0.9, 0.2, 1] as const;

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const lineH = useTransform(scrollYProgress, [0.1, 0.9], ["0%", "100%"]);

  return (
    <section id="process" className="relative py-24 md:py-36">
      <div className="mx-auto max-w-[1500px] px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-20">
          <div>
            <div className="flex items-center gap-3 text-[11px] tracking-[0.4em] uppercase text-gold-300/80 mb-6">
              <span className="w-10 h-px bg-gold-300/60" />
              The Process
            </div>
            <h2 className="font-serif text-5xl md:text-7xl leading-[0.95] tracking-tight max-w-[14ch]">
              Five quiet <span className="gold-text italic">acts</span>.
            </h2>
          </div>
          <p className="text-white/55 text-sm tracking-wide max-w-md font-light">
            A commission unfolds over months, not minutes. Each act is an exchange.
          </p>
        </div>

        <div ref={ref} className="relative grid md:grid-cols-12 gap-x-10">
          <div className="hidden md:block md:col-span-1 relative">
            <div className="absolute top-0 bottom-0 left-3 w-px bg-white/10" />
            <motion.div
              style={{ height: lineH }}
              className="absolute top-0 left-3 w-px bg-gradient-to-b from-gold-300 via-gold-300/70 to-transparent"
            />
          </div>

          <ul className="md:col-span-11 space-y-12">
            {STEPS.map((s, i) => (
              <motion.li
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, ease, delay: 0.05 * i }}
                className="grid md:grid-cols-12 gap-6 md:gap-10 items-start"
              >
                <div className="md:col-span-2 font-display text-5xl text-gold-300/80">
                  <span className="block text-[10px] tracking-[0.4em] uppercase text-white/40 mb-2">
                    Act {String(i + 1).padStart(2, "0")}
                  </span>
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="md:col-span-10">
                  <h3 className="font-serif italic text-3xl md:text-4xl text-white mb-3">{s.title}</h3>
                  <p className="text-white/60 leading-relaxed font-light max-w-2xl">{s.body}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
