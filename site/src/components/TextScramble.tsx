import { useEffect, useState } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789·";

interface Props {
  words: string[];
  intervalMs?: number;
  className?: string;
}

export default function TextScramble({ words, intervalMs = 2800, className }: Props) {
  const [display, setDisplay] = useState(words[0]);
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    let cancel = false;
    let frame = 0;
    let resolveTimer = 0;

    const cycle = () => {
      const next = (idx + 1) % words.length;
      const from = words[idx];
      const to = words[next];
      const length = Math.max(from.length, to.length);
      const queue: { from: string; to: string; start: number; end: number }[] = [];
      for (let i = 0; i < length; i++) {
        const fc = from[i] || "";
        const tc = to[i] || "";
        const start = Math.floor(Math.random() * 18);
        const end = start + Math.floor(Math.random() * 18) + 12;
        queue.push({ from: fc, to: tc, start, end });
      }

      const animate = () => {
        if (cancel) return;
        let output = "";
        let done = 0;
        for (const q of queue) {
          if (frame >= q.end) {
            done++;
            output += q.to;
          } else if (frame >= q.start) {
            output += CHARS[Math.floor(Math.random() * CHARS.length)];
          } else {
            output += q.from;
          }
        }
        setDisplay(output);
        frame++;
        if (done < queue.length) {
          requestAnimationFrame(animate);
        } else {
          frame = 0;
          setIdx(next);
        }
      };
      animate();
    };

    resolveTimer = window.setTimeout(cycle, intervalMs);
    return () => {
      cancel = true;
      clearTimeout(resolveTimer);
    };
  }, [idx, words, intervalMs]);

  return <span className={className}>{display}</span>;
}
