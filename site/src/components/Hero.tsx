import { motion } from "framer-motion";
import type { SiteData } from "../types";
import Magnetic from "./Magnetic";
import Counter from "./Counter";
import TextScramble from "./TextScramble";
import ParticleCanvas from "./ParticleCanvas";
import ImgX from "./ImgX";

const ease = [0.2, 0.9, 0.2, 1] as const;

export default function Hero({ data }: { data: SiteData }) {
  const heroImage = data.posts[0]?.images[0] || "/content/profile.webp";

  return (
    <section id="top" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="aurora" />
      <div className="grain" />

      <motion.div
        initial={{ scale: 1.15, opacity: 0, filter: "blur(20px)" }}
        animate={{ scale: 1, opacity: 0.45, filter: "blur(0px)" }}
        transition={{ duration: 2.6, ease }}
        className="absolute inset-0 z-0"
      >
        <ImgX
          src={heroImage}
          alt="VI Furniture atelier interior"
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className="w-full h-full object-cover"
          style={{ filter: "saturate(0.85) contrast(1.05)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/60 to-ink-900/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-900/85 via-transparent to-ink-900/40" />
      </motion.div>

      {/* particle constellation */}
      <div className="absolute inset-0 z-[1] opacity-70">
        <ParticleCanvas />
      </div>

      <div className="relative z-10 mx-auto max-w-[1500px] px-6 md:px-10 w-full pt-32 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 0.4 }}
          className="flex items-center gap-3 text-[11px] tracking-[0.4em] text-gold-300/80 uppercase mb-8"
        >
          <span className="w-10 h-px bg-gold-300/60" />
          {data.profile.is_verified && <span>Verified Atelier</span>}
          <span className="w-1 h-1 rounded-full bg-gold-300/60" />
          <span>Edition №&nbsp;{String(data.stats.total_posts).padStart(3, "0")}</span>
        </motion.div>

        <h1 className="font-serif font-light leading-[0.9] tracking-tight text-[12vw] md:text-[8.5vw] max-w-[12ch]">
          <SplitWord text="Luxurious." delay={0.6} />
          <br />
          <span className="gold-text italic"><SplitWord text="Elegant." delay={0.9} /></span>
          <br />
          <span className="inline-block overflow-hidden">
            <motion.span
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.1, ease, delay: 1.2 }}
              className="inline-block"
            >
              <TextScramble
                words={["Always.", "Toujours.", "Sempre.", "Selalu.", "永遠."]}
                className="inline-block"
              />
            </motion.span>
          </span>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 1.6 }}
          className="mt-12 flex flex-col md:flex-row md:items-end md:justify-between gap-8 max-w-[1100px]"
        >
          <p className="text-white/70 text-lg md:text-xl max-w-[42ch] font-light leading-relaxed">
            An atelier of <em className="text-gold-300/90 not-italic">heirloom-grade</em> furniture. Where each piece is composed — not produced — for those who recognise the difference.
          </p>

          <div className="flex items-center gap-6">
            <Magnetic strength={0.3}>
              <a
                href="#collection"
                className="group relative inline-flex items-center gap-3 pl-7 pr-2 py-2 rounded-full border border-gold-300/40 hover:border-gold-300 transition"
              >
                <span className="text-[12px] tracking-[0.3em] uppercase text-white/90">Discover the collection</span>
                <span className="w-9 h-9 rounded-full bg-gold-300 text-ink-900 grid place-items-center group-hover:translate-x-1 transition-transform">
                  <Arrow />
                </span>
              </a>
            </Magnetic>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="mt-16 md:mt-20 grid grid-cols-3 max-w-md md:max-w-lg gap-px overflow-hidden rounded-md glass"
        >
          <Mini label="Pieces" to={data.stats.total_posts} />
          <Mini label="Frames" to={data.stats.total_images} />
          <Mini
            label="Admiration"
            to={data.stats.total_likes}
            format={(n) => `${(n / 1000).toFixed(1)}k`}
          />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3 text-[10px] tracking-[0.4em] uppercase text-white/40"
      >
        <span>Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-gold-300/70 to-transparent animate-glow-pulse" />
      </motion.div>
    </section>
  );
}

function Mini({ label, to, format }: { label: string; to: number; format?: (n: number) => string }) {
  return (
    <div className="px-3 py-3 md:px-5 md:py-4 bg-ink-900/40">
      <div className="text-[9px] md:text-[10px] tracking-[0.3em] md:tracking-[0.35em] text-white/40 uppercase">{label}</div>
      <div className="mt-1 font-display text-lg md:text-2xl text-white">
        <Counter to={to} format={format} />
      </div>
    </div>
  );
}

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SplitWord({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <span className="inline-block overflow-hidden">
      <motion.span
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1.1, ease, delay }}
        className="inline-block"
      >
        {text}
      </motion.span>
    </span>
  );
}
