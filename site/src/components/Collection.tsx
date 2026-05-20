import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import type { Post } from "../types";
import Lightbox from "./Lightbox";
import Tilt from "./Tilt";
import ImgX from "./ImgX";

const ease = [0.2, 0.9, 0.2, 1] as const;

interface Props {
  posts: Post[];
}

/**
 * Multi-column masonry. CSS `columns` keeps the editorial feel and never produces
 * empty cells, regardless of how many curated posts exist. Each tile keeps its
 * natural aspect ratio so the photo isn't crop-distorted.
 */
export default function Collection({ posts }: Props) {
  const [active, setActive] = useState<Post | null>(null);

  return (
    <section id="collection" className="relative py-24 md:py-36">
      <div className="mx-auto max-w-[1500px] px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-3 text-[11px] tracking-[0.4em] uppercase text-gold-300/80 mb-6">
              <span className="w-10 h-px bg-gold-300/60" />
              The Collection
            </div>
            <h2 className="font-serif text-5xl md:text-7xl leading-[0.95] tracking-tight max-w-[12ch]">
              Selected <span className="gold-text italic">works</span>.
            </h2>
          </div>
          <p className="text-white/55 text-sm tracking-wide max-w-md font-light">
            A living archive — drawn directly from the atelier. Click any frame to expand.
          </p>
        </div>

        <div
          className="
            [column-fill:_balance]
            columns-1 sm:columns-2 lg:columns-3
            gap-3 md:gap-5
          "
        >
          {posts.map((post, idx) => (
            <Tile key={post.id} post={post} idx={idx} onOpen={() => setActive(post)} />
          ))}
        </div>
      </div>

      {active && <Lightbox post={active} onClose={() => setActive(null)} />}
    </section>
  );
}

function Tile({ post, idx, onOpen }: { post: Post; idx: number; onOpen: () => void }) {
  const hero = post.images[0];
  const ratio = useImageRatio(hero);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.9, ease, delay: (idx % 6) * 0.05 }}
      className="mb-3 md:mb-5 break-inside-avoid"
    >
      <Tilt max={5} onClick={onOpen} className="tile group relative w-full cursor-pointer">
        <div className="relative w-full" style={{ aspectRatio: ratio || "4 / 5" }}>
          <ImgX
            src={hero}
            alt={post.caption.slice(0, 60) || "VI Furniture piece"}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 z-[5] pointer-events-none mix-blend-screen opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              background:
                "radial-gradient(420px circle at var(--mx,50%) var(--my,50%), rgba(214,181,107,0.18), transparent 50%)",
            }}
          />
          <div
            data-cursor="zoom"
            className="absolute inset-0 z-10 flex flex-col justify-between p-5 md:p-7 pointer-events-none"
          >
            <div className="flex items-start justify-between">
              <span className="text-[10px] tracking-[0.4em] uppercase text-white/80 glass px-2.5 py-1 rounded-full">
                №&nbsp;{String(idx + 1).padStart(2, "0")}
              </span>
              {post.images.length > 1 && (
                <span className="text-[10px] tracking-[0.3em] uppercase text-white/80 glass px-2.5 py-1 rounded-full flex items-center gap-1.5">
                  <Stack />
                  {post.images.length}
                </span>
              )}
            </div>

            <div className="translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
              <p className="font-serif italic text-base md:text-lg text-white leading-tight line-clamp-2 max-w-[34ch]">
                {firstSentence(post.caption) || "An interior gesture by VI."}
              </p>
              <div className="mt-2 flex items-center gap-3 text-[10px] tracking-[0.3em] uppercase text-white/60">
                <span>{formatDate(post.date)}</span>
                <span className="w-1 h-1 bg-gold-300/80 rounded-full" />
                <span>{post.likes} ♡</span>
              </div>
            </div>
          </div>
        </div>
      </Tilt>
    </motion.div>
  );
}

/** Read the image's natural ratio so the masonry tile mirrors the photograph. */
function useImageRatio(src: string): string | null {
  const [ratio, setRatio] = useState<string | null>(null);
  useEffect(() => {
    if (!src) return;
    let cancelled = false;
    const img = new Image();
    img.onload = () => {
      if (cancelled) return;
      if (img.naturalWidth && img.naturalHeight) {
        setRatio(`${img.naturalWidth} / ${img.naturalHeight}`);
      }
    };
    img.src = src;
    return () => {
      cancelled = true;
    };
  }, [src]);
  return ratio;
}

function firstSentence(s: string) {
  const clean = s.replace(/@\w+/g, "").replace(/#\w+/g, "").trim();
  const match = clean.match(/^[^.!?]+[.!?]/);
  return (match ? match[0] : clean).slice(0, 120);
}

function formatDate(s?: string) {
  if (!s) return "";
  try {
    const d = new Date(s.replace(" ", "T"));
    return d.toLocaleDateString("en-GB", { month: "short", year: "numeric" });
  } catch {
    return "";
  }
}

function Stack() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
      <rect x="6" y="6" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <rect x="3" y="3" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}
