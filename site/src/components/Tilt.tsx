import { useRef, useState, type ReactNode, type MouseEvent } from "react";

interface Props {
  children: ReactNode;
  max?: number;
  className?: string;
  onClick?: () => void;
}

export default function Tilt({ children, max = 8, className, onClick }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [t, setT] = useState({ rx: 0, ry: 0, mx: 50, my: 50 });

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (py - 0.5) * -max;
    const ry = (px - 0.5) * max;
    setT({ rx, ry, mx: px * 100, my: py * 100 });
  };

  const reset = () => setT({ rx: 0, ry: 0, mx: 50, my: 50 });

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      onClick={onClick}
      className={className}
      style={{
        transform: `perspective(1000px) rotateX(${t.rx}deg) rotateY(${t.ry}deg)`,
        transformStyle: "preserve-3d",
        transition: "transform 0.25s cubic-bezier(0.2,0.9,0.2,1)",
        ["--mx" as any]: `${t.mx}%`,
        ["--my" as any]: `${t.my}%`,
      }}
    >
      {children}
    </div>
  );
}
