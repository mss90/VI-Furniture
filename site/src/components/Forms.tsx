import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import AnimatedFurniture from "./AnimatedFurniture";

const FORMS = [
  { piece: "armchair" as const, name: "Armchair", code: "AC", note: "Solo silhouette · enclosed shoulders" },
  { piece: "sofa" as const, name: "Sofa", code: "SF", note: "Three-seat composition · low arm" },
  { piece: "pendant" as const, name: "Pendant", code: "PD", note: "Wide cone shade · brushed brass" },
  { piece: "console" as const, name: "Console", code: "CS", note: "Lifted top · cross-stretcher" },
  { piece: "chaise" as const, name: "Chaise", code: "CH", note: "Single arm · low back curve" },
];

const ease = [0.2, 0.9, 0.2, 1] as const;

export default function Forms() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // horizontal drift through the typology gallery — desktop only to avoid mobile overflow
  const isMobile = typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches;
  const x = useTransform(scrollYProgress, [0, 1], isMobile ? ["0%", "0%"] : ["4%", "-4%"]);

  return (
    <section id="forms" ref={ref} className="relative py-24 md:py-36 overflow-hidden">
      <div className="mx-auto max-w-[1500px] px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-3 text-[11px] tracking-[0.4em] uppercase text-gold-300/80 mb-6">
              <span className="w-10 h-px bg-gold-300/60" />
              The Typology
            </div>
            <h2 className="font-serif text-5xl md:text-7xl leading-[0.95] tracking-tight max-w-[14ch]">
              The <span className="gold-text italic">forms</span> we keep.
            </h2>
          </div>
          <p className="text-white/55 text-sm tracking-wide max-w-md font-light">
            A small grammar of pieces, refined over time. Each one drawn before it is made.
          </p>
        </div>
      </div>

      <motion.div
        style={{ x }}
        className="relative grid grid-cols-2 md:grid-cols-5 gap-px border-y border-white/8 bg-ink-800/30"
      >
        {FORMS.map((f, i) => (
          <motion.figure
            key={f.code}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1, ease, delay: i * 0.08 }}
            className="relative aspect-[4/5] flex flex-col justify-between bg-ink-900/60 p-6 md:p-8 group"
          >
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-[radial-gradient(circle_at_50%_60%,rgba(214,181,107,0.10),transparent_60%)]" />

            <div className="relative flex items-start justify-between">
              <span className="text-[9px] tracking-[0.4em] uppercase text-gold-300/70">
                {String(i + 1).padStart(2, "0")} · {f.code}
              </span>
              <span className="text-[9px] tracking-[0.3em] uppercase text-white/30">
                Form
              </span>
            </div>

            <div className="relative flex-1 grid place-items-center my-6">
              <AnimatedFurniture
                piece={f.piece}
                className="w-[78%] max-w-[280px]"
                drawDuration={2.2}
                scrollLinked
              />
            </div>

            <div className="relative">
              <div className="font-serif italic text-xl md:text-2xl text-white">{f.name}</div>
              <div className="mt-1 text-[10px] tracking-[0.3em] uppercase text-white/45 leading-relaxed">
                {f.note}
              </div>
            </div>
          </motion.figure>
        ))}
      </motion.div>
    </section>
  );
}
