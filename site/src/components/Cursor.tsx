import { useEffect, useRef } from "react";

export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0, rx: 0, ry: 0 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      pos.current.x = e.clientX;
      pos.current.y = e.clientY;
      if (dot.current) {
        dot.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
      }
    };
    const tick = () => {
      pos.current.rx += (pos.current.x - pos.current.rx) * 0.15;
      pos.current.ry += (pos.current.y - pos.current.ry) * 0.15;
      if (ring.current) {
        ring.current.style.transform = `translate(${pos.current.rx}px, ${pos.current.ry}px) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(tick);
    };
    let raf = requestAnimationFrame(tick);

    const over = (e: Event) => {
      const t = e.target as HTMLElement;
      if (!ring.current) return;
      if (t.closest("a, button, .tile, [data-cursor='zoom']")) {
        ring.current.style.width = "56px";
        ring.current.style.height = "56px";
        ring.current.style.borderColor = "rgba(214,181,107,1)";
      } else {
        ring.current.style.width = "32px";
        ring.current.style.height = "32px";
        ring.current.style.borderColor = "rgba(214,181,107,0.7)";
      }
    };

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseover", over);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", over);
    };
  }, []);

  return (
    <>
      <div ref={dot} className="cursor-dot" />
      <div ref={ring} className="cursor-ring" />
    </>
  );
}
