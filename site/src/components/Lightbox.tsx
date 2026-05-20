import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import type { Post } from "../types";

const ease = [0.2, 0.9, 0.2, 1] as const;

export default function Lightbox({ post, onClose }: { post: Post; onClose: () => void }) {
  const [idx, setIdx] = useState(0);
  const total = post.images.length;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setIdx((i) => (i + 1) % total);
      if (e.key === "ArrowLeft") setIdx((i) => (i - 1 + total) % total);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [total, onClose]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
        className="fixed inset-0 z-[100] bg-ink-900/95 backdrop-blur-xl flex"
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-10 w-12 h-12 rounded-full border border-white/20 hover:border-gold-300 grid place-items-center text-white/80 hover:text-white transition"
          aria-label="Close"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>

        <div className="flex-1 flex items-center justify-center p-6 md:p-12 relative">
          <motion.img
            key={idx}
            src={post.images[idx]}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease }}
            className="max-w-full max-h-[80vh] object-contain rounded-md shadow-[0_30px_80px_rgba(0,0,0,0.5)]"
          />

          {total > 1 && (
            <>
              <button
                onClick={() => setIdx((i) => (i - 1 + total) % total)}
                className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-white/15 hover:border-gold-300 grid place-items-center text-white/70 hover:text-white transition"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                onClick={() => setIdx((i) => (i + 1) % total)}
                className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-white/15 hover:border-gold-300 grid place-items-center text-white/70 hover:text-white transition"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </>
          )}
        </div>

        <aside className="hidden md:flex w-[380px] border-l border-white/5 bg-ink-800/60 p-10 flex-col">
          <div className="text-[10px] tracking-[0.4em] uppercase text-gold-300/80 mb-4">VI Atelier</div>
          <p className="font-serif italic text-2xl text-white/95 leading-snug">
            {post.caption.split("\n")[0] || "An interior gesture by VI."}
          </p>
          {post.caption && post.caption.length > 80 && (
            <p className="mt-4 text-sm text-white/55 font-light leading-relaxed whitespace-pre-wrap">
              {post.caption}
            </p>
          )}
          <div className="hairline my-8" />
          <dl className="space-y-3 text-sm">
            <Row k="Frame" v={`${idx + 1} / ${total}`} />
            <Row k="Captured" v={formatDate(post.date)} />
            <Row k="Admired" v={`${post.likes}`} />
            {post.location && <Row k="From" v={post.location.replace(/-/g, " ")} />}
          </dl>
          <div className="mt-auto pt-8">
            <a
              href={post.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-[11px] tracking-[0.3em] uppercase text-gold-300 hover:text-white transition"
            >
              View origin
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                <path d="M7 17L17 7M9 7h8v8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </aside>
      </motion.div>
    </AnimatePresence>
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

function formatDate(s?: string) {
  if (!s) return "";
  try {
    const d = new Date(s.replace(" ", "T"));
    return d.toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" });
  } catch {
    return s;
  }
}
