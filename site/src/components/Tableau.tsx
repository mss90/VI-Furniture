import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { Post } from "../types";
import ImgX from "./ImgX";

/**
 * A cinematic hero-photograph moment with parallax depth layers.
 * No sticky-pin, no 3D — the section scrolls past naturally while the photo,
 * a secondary frame, and editorial decorations each drift at their own speed.
 */
export default function Tableau({ posts }: { posts: Post[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Pick the two most-image-rich curated posts so we have two genuine VI shots
  const sorted = [...posts].sort((a, b) => b.images.length - a.images.length);
  const hero = sorted[0];
  const counter = sorted[1] ?? sorted[0];
  const heroImage = hero?.images[0] || "/content/profile.webp";
  const counterImage = counter?.images[counter.images.length > 1 ? 1 : 0] || heroImage;

  // Hero photo: Ken Burns zoom + slight drift
  const heroScale = useTransform(scrollYProgress, [0, 1], [1.18, 1.32]);
  const heroY = useTransform(scrollYProgress, [0, 1], ["-4%", "6%"]);
  const heroX = useTransform(scrollYProgress, [0, 1], ["-2%", "2%"]);

  // Wide clip reveal that opens then closes
  const clipPath = useTransform(
    scrollYProgress,
    [0, 0.2, 0.7, 1],
    [
      "inset(18% 22% 18% 22%)",
      "inset(0% 0% 0% 0%)",
      "inset(0% 0% 0% 0%)",
      "inset(8% 12% 8% 12%)",
    ]
  );

  // Secondary smaller frame: floats across at a faster speed
  const counterY = useTransform(scrollYProgress, [0, 1], ["18vh", "-22vh"]);
  const counterRotate = useTransform(scrollYProgress, [0, 1], [-3, 2.4]);
  const counterScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.86, 1.0, 0.94]);

  // Headline text rises and drifts
  const titleY = useTransform(scrollYProgress, [0, 1], ["20vh", "-12vh"]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.18, 0.78, 1], [0, 1, 1, 0]);

  // Decorative gold vertical line drifts opposite
  const lineY = useTransform(scrollYProgress, [0, 1], ["-8vh", "12vh"]);

  // Editorial caption block enters from below at a deep stage
  const captionY = useTransform(scrollYProgress, [0.3, 0.7, 1], ["12vh", "0vh", "-8vh"]);
  const captionOpacity = useTransform(scrollYProgress, [0.32, 0.5, 0.78, 0.95], [0, 1, 1, 0]);

  // Frame counter / time-stamp HUD ticking with scroll
  const frameVal = useTransform(scrollYProgress, [0, 1], [0, 240]);

  return (
    <section
      id="tableau"
      ref={ref}
      className="relative overflow-hidden"
      style={{ minHeight: "180vh" }}
    >
      <div className="aurora opacity-25" />
      <div className="grain" />

      {/* HERO photo with clip-path reveal */}
      <motion.div
        style={{ clipPath }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <motion.div style={{ scale: heroScale, x: heroX, y: heroY }} className="w-full h-full will-change-transform">
          <ImgX src={heroImage} alt="VI Furniture composition" sizes="100vw" className="w-full h-full object-cover" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/30 to-ink-900/65" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-900/70 via-transparent to-ink-900/30" />
      </motion.div>

      {/* DRIFTING decorative vertical line — parallax depth layer 2 */}
      <motion.div
        style={{ y: lineY }}
        className="absolute top-[18%] left-[8vw] w-px h-48 bg-gradient-to-b from-gold-300/80 to-transparent z-10"
      />

      {/* COUNTER frame — parallax depth layer 3 (small framed photo that drifts past) */}
      <motion.div
        style={{ y: counterY, rotate: counterRotate, scale: counterScale }}
        className="absolute top-[28%] right-[6vw] md:right-[10vw] z-20 w-44 md:w-72 aspect-[3/4] rounded-md overflow-hidden border border-white/15 shadow-[0_30px_80px_rgba(0,0,0,0.55)]"
      >
        <ImgX src={counterImage} alt="Detail frame" sizes="(min-width: 768px) 18rem, 11rem" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900/50 to-transparent" />
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[8px] tracking-[0.4em] uppercase text-white/80">
          <span>Frame</span>
          <span className="text-gold-300">№ 02</span>
        </div>
      </motion.div>

      {/* HUD top-right */}
      <div className="absolute top-8 right-8 z-30 hidden md:flex flex-col items-end gap-2 text-[9px] tracking-[0.4em] uppercase text-gold-300/70 font-mono pointer-events-none">
        <div className="glass px-2 py-1 rounded">VIEW · TABLEAU</div>
        <FrameReadout mv={frameVal} />
        <div className="glass px-2 py-1 rounded">F · 1.4 · 50mm</div>
      </div>

      {/* HEADLINE — parallax depth layer 4 (foreground) */}
      <motion.div
        style={{ y: titleY, opacity: titleOpacity }}
        className="relative z-30 mx-auto max-w-[1500px] px-6 md:px-10 pt-[28vh] md:pt-[32vh]"
      >
        <div className="flex items-center gap-3 text-[11px] tracking-[0.5em] uppercase text-gold-300/85 mb-8">
          <span className="w-12 h-px bg-gold-300/60" />
          A Tableau · Selected Frame
        </div>
        <h2 className="font-serif font-light leading-[0.9] tracking-tight text-[14vw] md:text-[9vw] max-w-[14ch]">
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: "100%" }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, ease: [0.2, 0.9, 0.2, 1] }}
              className="block"
            >
              Composed
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: "100%" }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, ease: [0.2, 0.9, 0.2, 1], delay: 0.15 }}
              className="block gold-text italic"
            >
              in light.
            </motion.span>
          </span>
        </h2>
      </motion.div>

      {/* CAPTION — appears deeper into scroll */}
      <motion.div
        style={{ y: captionY, opacity: captionOpacity }}
        className="relative z-30 mx-auto max-w-[1500px] px-6 md:px-10 mt-[18vh] grid md:grid-cols-12 gap-10"
      >
        <div className="md:col-span-5 md:col-start-7">
          <div className="text-[10px] tracking-[0.5em] uppercase text-gold-300/85 mb-4">
            On photographing the work
          </div>
          <p className="font-serif italic text-2xl md:text-3xl text-white leading-tight">
            The piece does not pose. The room is dressed for the piece — and then we wait for the light to find it.
          </p>
          <div className="hairline mt-8 max-w-[3rem]" />
          <div className="mt-4 flex items-center gap-3 text-[10px] tracking-[0.4em] uppercase text-white/45">
            <span>Atelier · Beirut</span>
            <span className="w-1 h-1 bg-gold-300/80 rounded-full" />
            <span>Photographed by hand</span>
          </div>
        </div>
      </motion.div>

      {/* HAIRLINE at bottom of section */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-300/40 to-transparent z-30" />
    </section>
  );
}

function FrameReadout({ mv }: { mv: any }) {
  const [v, setV] = useStateLike(mv);
  void setV;
  return (
    <div className="glass px-2 py-1 rounded">
      FRAME · <span className="text-gold-300 tabular-nums">{Math.round(v).toString().padStart(3, "0")}</span>
    </div>
  );
}

import { useEffect, useState } from "react";
function useStateLike(mv: any): [number, (n: number) => void] {
  const [v, setV] = useState(mv.get());
  useEffect(() => mv.on("change", setV), [mv]);
  return [v, setV];
}
