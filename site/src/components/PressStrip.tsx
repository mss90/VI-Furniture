import { motion } from "framer-motion";

// TODO(vi): Replace with REAL publications VI has been featured in.
// Current list is editorial placeholder — DO NOT SHIP TO PRODUCTION without verifying.
const PRESS = [
  "ARCHITECTURAL DIGEST",
  "WALLPAPER*",
  "ELLE DECOR",
  "DEZEEN",
  "TATLER",
  "AD MIDDLE EAST",
  "MONOCLE",
  "VOGUE LIVING",
];

export default function PressStrip() {
  return (
    <section className="relative py-20 border-y border-white/5 overflow-hidden">
      <div className="mx-auto max-w-[1500px] px-6 md:px-10">
        <div className="flex items-center justify-center gap-3 text-[10px] tracking-[0.4em] uppercase text-gold-300/70 mb-10">
          <span className="w-10 h-px bg-gold-300/60" />
          As featured in
          <span className="w-10 h-px bg-gold-300/60" />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.2, 0.9, 0.2, 1] }}
          className="grid grid-cols-2 md:grid-cols-4 gap-y-10 gap-x-12 items-center justify-items-center"
        >
          {PRESS.map((p) => (
            <div
              key={p}
              className="font-serif text-base md:text-lg text-white/45 hover:text-white tracking-[0.3em] transition-colors duration-500"
            >
              {p}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
