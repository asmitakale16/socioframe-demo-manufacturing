import { useEffect, useState } from "react";

export function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [label, setLabel] = useState<string | null>(null);
  const [variant, setVariant] = useState<"default" | "active">("default");

  useEffect(() => {
    if (matchMedia("(hover: none)").matches) return;

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      const el = e.target as HTMLElement | null;
      const interactive = el?.closest<HTMLElement>("[data-cursor]");
      if (interactive) {
        setLabel(interactive.dataset.cursor ?? null);
        setVariant("active");
      } else if (el?.closest("a, button, input, textarea, [role=button]")) {
        setLabel(null);
        setVariant("active");
      } else {
        setLabel(null);
        setVariant("default");
      }
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div
      className="pointer-events-none fixed left-0 top-0 z-[100] hidden md:block"
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
        transition: "transform 60ms linear",
      }}
      aria-hidden
    >
      <div
        className={`relative -translate-x-1/2 -translate-y-1/2 rounded-full border border-foreground/80 transition-all duration-300 ease-out ${
          variant === "active"
            ? "h-16 w-16 bg-foreground/5 backdrop-blur-sm"
            : "h-3 w-3 bg-foreground/90"
        }`}
      >
        {label && (
          <span className="absolute inset-0 flex items-center justify-center font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-foreground">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
