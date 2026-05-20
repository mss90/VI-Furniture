import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const ease = [0.7, 0, 0.2, 1] as const;

export default function Loader() {
  const [show, setShow] = useState(true);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const seen = sessionStorage.getItem("vi_loader_seen");
    if (seen) {
      setShow(false);
      return;
    }
    const t1 = setTimeout(() => setStep(1), 1100);
    const t2 = setTimeout(() => setStep(2), 2200);
    const t3 = setTimeout(() => {
      sessionStorage.setItem("vi_loader_seen", "1");
      setShow(false);
    }, 3200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 1.1, ease }}
          className="fixed inset-0 z-[200] bg-ink-900 grid place-items-center overflow-hidden"
        >
          <div className="aurora opacity-40" />
          <div className="relative z-10 flex flex-col items-center">
            <svg width="140" height="140" viewBox="0 0 100 100" className="text-gold-300">
              <motion.path
                d="M 20 25 L 50 80 L 80 25"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.3, ease }}
              />
              <motion.circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.5"
                strokeOpacity="0.5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.8, ease, delay: 0.3 }}
              />
            </svg>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: step >= 1 ? 1 : 0, y: step >= 1 ? 0 : 8 }}
              transition={{ duration: 0.8, ease }}
              className="mt-8 font-display text-[11px] tracking-[0.6em] text-white/90"
            >
              VI&nbsp;&nbsp;FURNITURE
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: step >= 2 ? 1 : 0 }}
              transition={{ duration: 0.6 }}
              className="mt-3 text-[10px] tracking-[0.4em] uppercase text-gold-300/70"
            >
              Atelier of Interior Composition
            </motion.div>

            <motion.div
              initial={{ width: 0 }}
              animate={{ width: step >= 1 ? 120 : 0 }}
              transition={{ duration: 1.6, ease }}
              className="mt-10 h-px bg-gradient-to-r from-transparent via-gold-300 to-transparent"
            />
          </div>

          {/* curtain rises */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: step >= 2 ? 1 : 0 }}
            transition={{ duration: 0.9, ease, delay: 0.1 }}
            style={{ transformOrigin: "bottom" }}
            className="absolute inset-x-0 bottom-0 h-full bg-gradient-to-t from-ink-900 to-ink-800/0 pointer-events-none"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
