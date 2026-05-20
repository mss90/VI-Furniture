import { useEffect, useState } from "react";

export default function TimeBadge() {
  const [now, setNow] = useState("");

  useEffect(() => {
    const update = () => {
      try {
        const formatter = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Beirut",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        });
        setNow(formatter.format(new Date()));
      } catch {
        setNow(new Date().toLocaleTimeString().slice(0, 5));
      }
    };
    update();
    const id = setInterval(update, 30 * 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="fixed bottom-6 left-6 z-40 hidden md:flex items-center gap-3 px-4 py-2 rounded-full glass text-[10px] tracking-[0.35em] uppercase text-white/70">
      <span className="w-1.5 h-1.5 rounded-full bg-gold-300 animate-glow-pulse" />
      Atelier Beirut · {now}
    </div>
  );
}
