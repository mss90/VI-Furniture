import { motion } from "framer-motion";
import type { SiteData } from "../types";

const ease = [0.2, 0.9, 0.2, 1] as const;

export default function Contact({ data }: { data: SiteData }) {
  return (
    <section id="contact" className="relative py-32 md:py-48 overflow-hidden">
      <div className="aurora opacity-40" />
      <div className="relative mx-auto max-w-[1500px] px-6 md:px-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease }}
        >
          <div className="text-[11px] tracking-[0.4em] uppercase text-gold-300/80 mb-6">
            Begin a Conversation
          </div>
          <h2 className="font-serif text-6xl md:text-[9rem] leading-[0.9] tracking-tight max-w-[16ch] mx-auto">
            Commission a <span className="gold-text italic">piece</span>.
          </h2>
          <p className="mt-10 max-w-xl mx-auto text-white/60 font-light leading-relaxed">
            Visit the atelier on Instagram for the working archive, or write directly. Each enquiry is read by hand.
          </p>

          <div className="mt-14 flex flex-col md:flex-row items-center justify-center gap-5">
            <a
              href={`https://instagram.com/${data.profile.username}`}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-3 pl-7 pr-2 py-2 rounded-full bg-gold-300 text-ink-900 hover:bg-gold-200 transition"
            >
              <span className="text-[12px] tracking-[0.3em] uppercase font-medium">@{data.profile.username}</span>
              <span className="w-9 h-9 rounded-full bg-ink-900 text-gold-300 grid place-items-center group-hover:rotate-12 transition-transform">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
              </span>
            </a>

            <a
              href="#collection"
              className="text-[12px] tracking-[0.3em] uppercase text-white/70 hover:text-white fancy-link"
            >
              Return to the collection
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
