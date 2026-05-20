import { motion, useMotionValue, useScroll, useSpring, useVelocity, useTransform, useAnimationFrame } from "framer-motion";
import { useRef } from "react";

const WORDS = [
  "HEIRLOOM",
  "HAND-FINISHED",
  "ARCHITECT-LED",
  "BESPOKE",
  "TIMELESS",
  "ATELIER",
  "SIGNATURE",
  "MASTERY",
];

const wrap = (min: number, max: number, v: number) => {
  const range = max - min;
  const wrapped = ((v - min) % range) + (range % range);
  return wrapped < 0 ? wrapped + range : wrapped + min;
};

export default function Marquee() {
  const ref = useRef<HTMLDivElement>(null);
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVel = useVelocity(scrollY);
  const smoothVel = useSpring(scrollVel, { damping: 50, stiffness: 400 });
  const velFactor = useTransform(smoothVel, [0, 1000], [0, 5], { clamp: false });

  const x = useTransform(baseX, (v) => `${wrap(-25, -75, v)}%`);
  const skew = useTransform(smoothVel, [-2000, 0, 2000], [-6, 0, 6]);

  const directionRef = useRef(1);

  useAnimationFrame((_, delta) => {
    let moveBy = directionRef.current * (delta / 1000) * -2.5;
    if (velFactor.get() < 0) directionRef.current = -1;
    else if (velFactor.get() > 0) directionRef.current = 1;
    moveBy += directionRef.current * moveBy * velFactor.get();
    baseX.set(baseX.get() + moveBy);
  });

  const tape = (
    <div className="flex items-center gap-12 px-12 py-8 font-serif italic text-5xl md:text-7xl text-white/80 whitespace-nowrap">
      {[...WORDS, ...WORDS, ...WORDS].map((w, i) => (
        <span key={i} className="flex items-center gap-12">
          {w}
          <span className="w-2 h-2 rotate-45 bg-gold-300" />
        </span>
      ))}
    </div>
  );

  return (
    <section ref={ref} className="relative overflow-hidden border-y border-white/5 bg-ink-800/40">
      <motion.div style={{ x, skewX: skew }} className="flex w-max">
        {tape}
        {tape}
        {tape}
      </motion.div>
    </section>
  );
}
