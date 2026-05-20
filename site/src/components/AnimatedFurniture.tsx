import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

type Piece = "armchair" | "sofa" | "pendant" | "console" | "chaise";

const PIECES: Record<Piece, { vb: string; paths: string[]; aspect: number }> = {
  armchair: {
    aspect: 1,
    vb: "0 0 240 240",
    paths: [
      // back + arm silhouette
      "M62 188 V100 Q62 70 92 64 H160 Q188 64 188 96 V188",
      // seat cushion
      "M62 132 H188",
      // armrest tops
      "M62 110 Q88 96 124 96 Q160 96 188 110",
      // legs
      "M70 188 V214 M180 188 V214 M110 188 V214 M140 188 V214",
      // floor shadow
      "M48 222 H202",
    ],
  },
  sofa: {
    aspect: 1.6,
    vb: "0 0 384 240",
    paths: [
      // long back
      "M36 188 V108 Q36 78 70 78 H314 Q348 78 348 108 V188",
      // arms
      "M36 188 V152 Q36 134 56 134 H328 Q348 134 348 152 V188",
      // cushion seams
      "M124 134 V188 M192 134 V188 M260 134 V188",
      // base + legs
      "M36 188 H348",
      "M52 188 V214 M332 188 V214 M192 188 V214",
      // floor line
      "M16 222 H368",
    ],
  },
  pendant: {
    aspect: 0.7,
    vb: "0 0 200 280",
    paths: [
      // cord
      "M100 8 V70",
      // canopy at ceiling
      "M84 8 H116",
      // shade — wide cone
      "M40 192 L60 70 H140 L160 192 Z",
      // bottom rim accent
      "M48 192 H152",
      // bulb hint inside
      "M88 200 Q100 220 112 200",
      // light spill
      "M70 210 L40 268 M130 210 L160 268",
    ],
  },
  console: {
    aspect: 1.4,
    vb: "0 0 336 240",
    paths: [
      // top
      "M20 108 H316",
      "M20 108 V124 H316 V108",
      // legs
      "M40 124 V210 M296 124 V210",
      // stretcher
      "M48 200 H288",
      // vase on top
      "M150 108 Q150 78 168 76 Q186 78 186 108",
      // small object
      "M210 108 V90 H226 V108",
      // floor line
      "M0 220 H336",
    ],
  },
  chaise: {
    aspect: 1.5,
    vb: "0 0 360 240",
    paths: [
      // headrest curve
      "M40 188 V148 Q40 80 100 76 Q140 74 150 104",
      // body
      "M150 104 H320",
      "M40 148 H320",
      "M320 104 V188",
      // seat line
      "M40 158 H320",
      // legs
      "M56 188 V218 M180 188 V218 M308 188 V218",
      // floor
      "M20 224 H344",
    ],
  },
};

interface Props {
  piece: Piece;
  className?: string;
  /** seconds for the line to draw in */
  drawDuration?: number;
  /** stroke color override */
  stroke?: string;
  /** size of the stroke */
  strokeWidth?: number;
  /** if true, attach to scroll progress (subtle rotate/scale) */
  scrollLinked?: boolean;
}

export default function AnimatedFurniture({
  piece,
  className,
  drawDuration = 2.4,
  stroke = "#d6b56b",
  strokeWidth = 1.1,
  scrollLinked = true,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [scrollLinked ? -2 : 0, scrollLinked ? 2 : 0]);
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [10, -10, 10]);

  const def = PIECES[piece];

  return (
    <motion.div
      ref={ref}
      style={{
        rotate,
        y,
        aspectRatio: `${def.aspect}`,
      }}
      className={className}
    >
      <svg viewBox={def.vb} width="100%" height="100%" fill="none">
        {def.paths.map((d, i) => (
          <motion.path
            key={i}
            d={d}
            stroke={stroke}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 0.85 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{
              pathLength: { duration: drawDuration, ease: [0.2, 0.9, 0.2, 1], delay: i * 0.12 },
              opacity: { duration: 0.6, delay: i * 0.12 },
            }}
          />
        ))}
        {/* soft underline accent */}
        <motion.line
          x1="0"
          x2="100%"
          y1={def.vb.split(" ")[3]}
          y2={def.vb.split(" ")[3]}
          stroke={stroke}
          strokeOpacity="0.3"
          strokeWidth={0.5}
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, delay: 0.4 }}
        />
      </svg>
    </motion.div>
  );
}
