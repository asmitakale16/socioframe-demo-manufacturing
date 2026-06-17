import { useEffect, useState } from "react";

export function LoadingScreen() {
  const [done, setDone] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const duration = 1700;
    let raf = 0;
    const tick = () => {
      const t = Math.min(1, (performance.now() - start) / duration);
      setProgress(t);
      if (t < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => setDone(true), 350);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      className={`fixed inset-0 z-[200] flex flex-col items-center justify-center bg-background transition-all duration-500 ${
        done ? "pointer-events-none -translate-y-full opacity-0" : ""
      }`}
      aria-hidden={done}
    >
      <div className="grid-lines absolute inset-0 opacity-40" />
      <div className="absolute inset-x-0 top-0 px-8 pt-6 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground sm:flex sm:justify-between">
        <span>SYS://NEXA.INIT</span>
        <span className="hidden sm:block">CAL.2026 / GLOBAL</span>
      </div>
      <div className="relative">
        <div className="font-display text-[clamp(2.5rem,9vw,7rem)] font-bold leading-none tracking-tight text-foreground">
          NEXA
        </div>
        <div
          className="absolute inset-0 overflow-hidden text-[clamp(2.5rem,9vw,7rem)] font-display font-bold leading-none tracking-tight text-primary"
          style={{ clipPath: `inset(0 ${(1 - progress) * 100}% 0 0)` }}
        >
          NEXA
        </div>
      </div>
      <div className="mt-4 font-mono text-xs uppercase tracking-[0.4em] text-muted-foreground">
        Industries
      </div>
      <div className="mt-12 h-px w-64 overflow-hidden bg-border">
        <div
          className="h-full bg-foreground"
          style={{ width: `${progress * 100}%` }}
        />
      </div>
      <div className="mt-3 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
        {Math.floor(progress * 100).toString().padStart(3, "0")} / 100 — initializing systems
      </div>
    </div>
  );
}
