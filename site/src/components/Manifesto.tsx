import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const ease = [0.2, 0.9, 0.2, 1] as const;

export default function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);

  return (
    <section id="manifesto" ref={ref} className="relative py-32 md:py-48">
      <motion.div style={{ y }} className="aurora opacity-30" />

      <div className="relative mx-auto max-w-[1500px] px-6 md:px-10 grid md:grid-cols-12 gap-12">
        <div className="md:col-span-3">
          <Eyebrow text="Manifesto" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease }}
          className="md:col-span-9"
        >
          <p className="font-serif text-3xl md:text-5xl leading-[1.15] tracking-tight text-white/90 max-w-[24ch]">
            We do not <em className="text-gold-300">manufacture</em>. We <span className="gold-text">compose</span>.
          </p>

          <div className="hairline my-12 max-w-md" />

          <div className="grid md:grid-cols-2 gap-10 text-white/65 leading-relaxed text-[15px] md:text-base font-light">
            <p>
              Every silhouette begins as a sketch; every joint is reasoned, never assumed. Materials are sourced for their grain, their patina, their <em>history</em> — then asked to behave with composure for the next hundred years.
            </p>
            <p>
              Our atelier rejects the language of seasons. A piece by VI does not retire. It enters a home as a presence and remains as one — quiet, sovereign, completely itself.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Eyebrow({ text }: { text: string }) {
  return (
    <div className="md:sticky md:top-32 flex items-center gap-3 text-[11px] tracking-[0.4em] uppercase text-gold-300/80">
      <span className="w-10 h-px bg-gold-300/60" />
      {text}
    </div>
  );
}
