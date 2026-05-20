import { motion } from "framer-motion";
import type { SiteData } from "../types";

const ease = [0.2, 0.9, 0.2, 1] as const;

export default function Atelier({ data }: { data: SiteData }) {
  const featured = data.posts[1] || data.posts[0];
  const heroImg = featured?.images[0];

  return (
    <section id="atelier" className="relative py-24 md:py-36 overflow-hidden">
      <div className="mx-auto max-w-[1500px] px-6 md:px-10 grid md:grid-cols-12 gap-10 md:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.1, ease }}
          className="md:col-span-6 order-2 md:order-1"
        >
          <div className="flex items-center gap-3 text-[11px] tracking-[0.4em] uppercase text-gold-300/80 mb-8">
            <span className="w-10 h-px bg-gold-300/60" />
            Inside the Atelier
          </div>
          <h2 className="font-serif text-5xl md:text-6xl leading-[1] tracking-tight">
            A practice of <span className="gold-text italic">patience</span>.
          </h2>

          <div className="hairline my-10 max-w-md" />

          <div className="space-y-5 text-white/65 font-light leading-relaxed">
            <p>
              Furniture, at VI, begins in the conversation between a client and a designer. A floor plan. A grain of timber chosen for its single, irreplaceable signature.
            </p>
            <p>
              Each commission is realised by a small bench of artisans — joiners, carvers, upholsterers — working under one principle: <em className="text-gold-300/90 not-italic">if it cannot last a lifetime, it does not leave the floor.</em>
            </p>
          </div>

          <ul className="mt-12 grid grid-cols-3 gap-px overflow-hidden rounded-md glass">
            <Pill k="Lead time" v="6–14 wks" />
            <Pill k="Edition" v="Numbered" />
            <Pill k="Guarantee" v="Lifetime" />
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.4, ease }}
          className="md:col-span-6 order-1 md:order-2 relative"
        >
          <div className="absolute -inset-6 bg-gold-300/10 blur-3xl -z-10" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-md">
            {heroImg && (
              <img
                src={heroImg}
                alt="Atelier"
                className="absolute inset-0 w-full h-full object-cover"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
              <div>
                <div className="text-[10px] tracking-[0.4em] text-gold-300/80 uppercase mb-1">Currently in atelier</div>
                <div className="font-serif italic text-xl text-white">No. {String(data.stats.total_posts).padStart(2, "0")} · {formatDate(featured?.date)}</div>
              </div>
              <div className="w-12 h-12 rounded-full border border-gold-300/60 grid place-items-center backdrop-blur-md bg-ink-900/30">
                <span className="w-2 h-2 rounded-full bg-gold-300 animate-glow-pulse" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Pill({ k, v }: { k: string; v: string }) {
  return (
    <li className="px-4 py-4 bg-ink-900/40">
      <div className="text-[10px] tracking-[0.3em] uppercase text-white/40">{k}</div>
      <div className="mt-1 font-display text-base text-white">{v}</div>
    </li>
  );
}

function formatDate(s?: string) {
  if (!s) return "—";
  try {
    return new Date(s.replace(" ", "T")).toLocaleDateString("en-GB", { month: "long", year: "numeric" });
  } catch {
    return "—";
  }
}
