import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useMemo, useRef, useState } from "react";
import type { Post } from "../types";

const STORY = [
  {
    eyebrow: "I · The Drawing",
    line: "A single line on linen paper. A drawing made before the brief.",
  },
  {
    eyebrow: "II · The Bench",
    line: "Cut, planed, dovetailed under the discipline of one joiner.",
  },
  {
    eyebrow: "III · The Finish",
    line: "Oiled to depth. Hand-rubbed for nine days. Signed and numbered.",
  },
];

const ease = [0.2, 0.9, 0.2, 1] as const;

export default function SignaturePiece({ post }: { post: Post }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // Image gallery — use all clean post images so the visual changes between acts
  const gallery = useMemo(() => {
    if (post.images.length >= STORY.length) return post.images.slice(0, STORY.length);
    return Array.from({ length: STORY.length }, (_, i) => post.images[i % post.images.length]);
  }, [post]);

  // Camera-pan + scale across the pin — short, lively
  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.18, 1.02, 1.12]);
  const imgX = useTransform(scrollYProgress, [0, 1], ["-3%", "3%"]);
  const imgY = useTransform(scrollYProgress, [0, 1], ["-2%", "2%"]);

  // Decorative drifters
  const accentY = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);
  const dustX = useTransform(scrollYProgress, [0, 1], ["-30%", "30%"]);

  const [activeIdx, setActiveIdx] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const span = 1 / STORY.length;
    const idx = Math.min(STORY.length - 1, Math.floor(v / span));
    if (idx !== activeIdx) setActiveIdx(idx);
  });

  return (
    <section
      ref={ref}
      className="relative bg-ink-900"
      style={{ height: `${STORY.length * 60}vh` }}
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* layered images crossfade between acts */}
        <div className="absolute inset-0">
          {gallery.map((src, i) => (
            <motion.div
              key={src + i}
              initial={false}
              animate={{
                opacity: activeIdx === i ? 1 : 0,
                scale: activeIdx === i ? 1 : 1.04,
              }}
              transition={{ duration: 1.1, ease }}
              className="absolute inset-0"
            >
              <motion.img
                style={{ scale: imgScale, x: imgX, y: imgY }}
                src={src}
                alt=""
                className="w-full h-full object-cover will-change-transform"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/45 to-ink-900/20" />
              <div className="absolute inset-0 bg-gradient-to-r from-ink-900/70 via-transparent to-ink-900/30" />
            </motion.div>
          ))}
        </div>

        {/* drifting accents */}
        <motion.div
          style={{ y: accentY }}
          className="absolute top-1/4 left-[6vw] w-px h-32 bg-gradient-to-b from-gold-300/70 to-transparent"
        />
        <motion.div
          style={{ x: dustX }}
          className="absolute top-1/3 right-[6vw] w-24 h-px bg-gradient-to-r from-transparent via-gold-300/60 to-transparent"
        />
        <div className="absolute inset-0 grain opacity-20 pointer-events-none" />

        {/* now-showing badge */}
        <div className="absolute top-10 left-0 right-0 flex justify-center z-10">
          <div className="flex items-center gap-3 text-[10px] tracking-[0.5em] uppercase text-gold-300/85 glass px-4 py-2 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-gold-300 animate-glow-pulse" />
            Now showing · Signature piece
          </div>
        </div>

        {/* Big numeral hovering top-left, anchored to the act */}
        <motion.div
          key={`num-${activeIdx}`}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease }}
          className="absolute top-[18vh] left-[6vw] z-10 font-serif italic text-[24vw] md:text-[14vw] leading-none gold-text opacity-30 pointer-events-none select-none"
        >
          {String(activeIdx + 1).padStart(2, "0")}
        </motion.div>

        {/* Caption block — bottom-left, animates between acts */}
        <div className="absolute bottom-0 left-0 right-0 z-20 p-6 md:p-12">
          <div className="mx-auto max-w-[1500px] grid md:grid-cols-12 gap-6 items-end">
            <div className="md:col-span-8 relative h-40 md:h-44">
              {STORY.map((s, i) => (
                <motion.div
                  key={i}
                  initial={false}
                  animate={{
                    opacity: activeIdx === i ? 1 : 0,
                    y: activeIdx === i ? 0 : 24,
                    filter: activeIdx === i ? "blur(0px)" : "blur(8px)",
                  }}
                  transition={{ duration: 0.7, ease }}
                  className="absolute inset-0"
                >
                  <div className="text-[10px] tracking-[0.5em] uppercase text-gold-300/85 mb-3">
                    {s.eyebrow}
                  </div>
                  <p className="font-serif italic text-2xl md:text-4xl text-white leading-[1.1] max-w-3xl">
                    {s.line}
                  </p>
                </motion.div>
              ))}
            </div>
            <div className="md:col-span-4 flex flex-col items-end gap-3 text-right">
              <div className="flex items-center gap-2">
                {STORY.map((_, i) => (
                  <span
                    key={i}
                    className="block h-px transition-all duration-700"
                    style={{
                      width: activeIdx === i ? 40 : 14,
                      background: activeIdx === i ? "#d6b56b" : "rgba(255,255,255,0.2)",
                    }}
                  />
                ))}
              </div>
              <div className="text-[10px] tracking-[0.4em] uppercase text-white/40">
                Edition · numbered
              </div>
              <a
                href={post.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-[11px] tracking-[0.3em] uppercase text-gold-300 hover:text-white transition fancy-link"
              >
                View archive
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                  <path d="M7 17L17 7M9 7h8v8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
