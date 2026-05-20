import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { Post } from "../types";

const ease = [0.2, 0.9, 0.2, 1] as const;

export default function HorizontalShowcase({ posts }: { posts: Post[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const items = posts.slice(0, 8);
  // travel from 0 to -((items - 1) * 100 / items)% so last card lands on screen
  const xPercent = useTransform(scrollYProgress, [0, 1], ["0%", `-${(items.length - 1) * (100 / items.length)}%`]);

  return (
    <section
      id="showcase"
      ref={ref}
      className="relative"
      style={{ height: `${items.length * 90}vh` }}
    >
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col">
        <div className="px-6 md:px-10 pt-28 pb-6 flex items-end justify-between">
          <div>
            <div className="flex items-center gap-3 text-[11px] tracking-[0.4em] uppercase text-gold-300/80 mb-4">
              <span className="w-10 h-px bg-gold-300/60" />
              Signature Pieces
            </div>
            <h2 className="font-serif text-4xl md:text-6xl leading-[0.95] tracking-tight">
              A <span className="gold-text italic">private</span> viewing.
            </h2>
          </div>
          <div className="hidden md:flex items-center gap-2 text-[10px] tracking-[0.4em] uppercase text-white/40">
            <Scroll />
            Scroll to move
          </div>
        </div>

        <div className="flex-1 relative overflow-hidden">
          <motion.div
            style={{ x: xPercent, width: `${items.length * 100}%` }}
            className="absolute inset-0 flex"
          >
            {items.map((post, i) => (
              <div
                key={post.id}
                className="relative h-full px-6 md:px-12 flex items-center"
                style={{ width: `${100 / items.length}%` }}
              >
                <motion.div
                  initial={{ opacity: 0.4 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ root: ref, margin: "-20% 0px" }}
                  transition={{ duration: 0.6 }}
                  className="relative w-full h-[78%] grid md:grid-cols-12 gap-8 items-center"
                >
                  <div className="md:col-span-7 h-full relative overflow-hidden rounded-md">
                    <img
                      src={post.images[0]}
                      alt={post.caption.slice(0, 60)}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-900/70 via-transparent to-transparent" />
                    <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                      <span className="font-display text-7xl md:text-8xl gold-text leading-none">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {post.images.length > 1 && (
                        <span className="text-[10px] tracking-[0.3em] uppercase text-white/80 glass px-2.5 py-1 rounded-full">
                          {post.images.length} frames
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="md:col-span-5 flex flex-col gap-6">
                    <div className="text-[10px] tracking-[0.4em] uppercase text-gold-300/70">
                      Piece №&nbsp;{String(i + 1).padStart(2, "0")} · Edition of 12
                    </div>
                    <p className="font-serif italic text-2xl md:text-4xl text-white leading-tight">
                      {firstSentence(post.caption) || "An interior gesture by VI."}
                    </p>
                    <div className="hairline" />
                    <dl className="space-y-2 text-sm">
                      <Row k="Captured" v={formatDate(post.date)} />
                      <Row k="Admiration" v={`${post.likes} ♡`} />
                      {post.location && <Row k="Location" v={post.location.replace(/-/g, " ")} />}
                    </dl>
                    <a
                      href={post.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-3 text-[11px] tracking-[0.3em] uppercase text-gold-300 hover:text-white transition"
                    >
                      <span className="w-8 h-px bg-gold-300" />
                      View archive
                    </a>
                  </div>
                </motion.div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between items-center text-white/80">
      <dt className="text-[10px] tracking-[0.3em] uppercase text-white/40">{k}</dt>
      <dd className="font-light capitalize">{v}</dd>
    </div>
  );
}

function firstSentence(s: string) {
  const clean = s.replace(/@\w+/g, "").replace(/#\w+/g, "").trim();
  const match = clean.match(/^[^.!?]+[.!?]/);
  return (match ? match[0] : clean).slice(0, 140);
}

function formatDate(s?: string) {
  if (!s) return "—";
  try {
    return new Date(s.replace(" ", "T")).toLocaleDateString("en-GB", { month: "long", year: "numeric" });
  } catch {
    return "—";
  }
}

function Scroll() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Suppress unused import warning
void ease;
