import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface Props {
  numeral: string;
  title: string;
  subtitle?: string;
  /** Pin duration multiplier */
  height?: string;
}

const ease = [0.2, 0.9, 0.2, 1] as const;

export default function Chapter({ numeral, title, subtitle, height = "160vh" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  // Choreography
  const eyebrowOpacity = useTransform(scrollYProgress, [0.15, 0.3, 0.65, 0.85], [0, 1, 1, 0]);
  const titleY = useTransform(scrollYProgress, [0.15, 0.55, 0.95], ["10vh", "0vh", "-12vh"]);
  const titleScale = useTransform(scrollYProgress, [0.15, 0.55, 0.95], [1.05, 1, 0.96]);
  const titleOpacity = useTransform(scrollYProgress, [0.15, 0.3, 0.7, 0.95], [0, 1, 1, 0]);
  const numeralRotate = useTransform(scrollYProgress, [0, 1], [-4, 4]);
  const numeralScale = useTransform(scrollYProgress, [0.1, 0.5, 0.95], [1.15, 1, 1.08]);
  const subY = useTransform(scrollYProgress, [0.15, 0.55, 0.95], ["6vh", "0vh", "-6vh"]);
  const subOpacity = useTransform(scrollYProgress, [0.3, 0.5, 0.75, 0.92], [0, 1, 1, 0]);
  const lineH = useTransform(scrollYProgress, [0.25, 0.65], ["0vw", "20vw"]);

  return (
    <section ref={ref} className="relative" style={{ height }}>
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col items-center justify-center">
        <div className="aurora opacity-20" />
        <div className="grain" />

        {/* Big numeral as background watermark — anchored top-right, NOT centered, so it never bleeds across the title */}
        <motion.div
          style={{ rotate: numeralRotate, scale: numeralScale, opacity: titleOpacity }}
          className="absolute -top-6 md:-top-12 right-[-3vw] md:right-[2vw] pointer-events-none select-none"
        >
          <span className="block font-serif italic gold-text text-[44vw] md:text-[28vw] leading-[0.78] opacity-[0.07]">
            {numeral}
          </span>
        </motion.div>

        {/* foreground stack */}
        <div className="relative z-10 text-center px-6 max-w-[1400px] mx-auto">
          <motion.div
            style={{ opacity: eyebrowOpacity }}
            className="flex items-center justify-center gap-4 text-[11px] tracking-[0.5em] uppercase text-gold-300/80 mb-10"
          >
            <span className="w-12 h-px bg-gold-300/60" />
            Chapter {numeral}
            <span className="w-12 h-px bg-gold-300/60" />
          </motion.div>

          <motion.h2
            style={{ y: titleY, scale: titleScale, opacity: titleOpacity }}
            className="font-serif font-light leading-[0.9] tracking-tight text-[14vw] md:text-[9vw]"
          >
            <span className="gold-text italic">{title}</span>
          </motion.h2>

          <motion.div
            style={{ width: lineH }}
            className="mx-auto mt-10 h-px bg-gradient-to-r from-transparent via-gold-300/70 to-transparent"
          />

          {subtitle && (
            <motion.p
              style={{ y: subY, opacity: subOpacity }}
              className="mt-8 max-w-2xl mx-auto font-serif italic text-lg md:text-2xl text-white/70 leading-relaxed"
            >
              {subtitle}
            </motion.p>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease }}
          className="absolute bottom-8 left-0 right-0 text-center text-[10px] tracking-[0.4em] uppercase text-white/30"
        >
          continue
          <div className="mx-auto mt-2 w-px h-8 bg-gradient-to-b from-gold-300/60 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
