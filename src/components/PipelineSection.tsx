import { useEffect, useRef, useState } from "react";
import materialsImg from "@/assets/stage-materials.jpg";
import engineeringImg from "@/assets/stage-engineering.jpg";
import manufacturingImg from "@/assets/stage-manufacturing.jpg";
import qualityImg from "@/assets/stage-quality.jpg";
import deliveryImg from "@/assets/stage-delivery.jpg";

const STAGES = [
  {
    n: "01",
    title: "Raw Materials",
    kicker: "Sourcing",
    body: "Aerospace-grade alloys, polymers and composites — traceable from origin, certified at intake, and qualified for tolerance before they ever touch a machine.",
    img: materialsImg,
  },
  {
    n: "02",
    title: "Engineering",
    kicker: "Design & Simulation",
    body: "Multi-physics simulation, generative geometry, and digital-twin validation. Every part proven in software before steel is cut.",
    img: engineeringImg,
  },
  {
    n: "03",
    title: "Manufacturing",
    kicker: "Production",
    body: "Synchronized robotic cells, five-axis CNC, and adaptive process control — running 24/7 with sub-micron repeatability.",
    img: manufacturingImg,
  },
  {
    n: "04",
    title: "Quality Control",
    kicker: "Verification",
    body: "100% inline metrology and statistical process control. Every unit logged, measured, and signed off against ISO 9001 and AS9100 standards.",
    img: qualityImg,
  },
  {
    n: "05",
    title: "Global Delivery",
    kicker: "Logistics",
    body: "Bonded warehousing, integrated freight, and real-time supply-chain telemetry — delivered to 50+ countries with on-time precision above 99%.",
    img: deliveryImg,
  },
];

export function PipelineSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const scrolled = Math.min(Math.max(-rect.top, 0), total);
      const p = total > 0 ? scrolled / total : 0;
      setProgress(p);
      setActive(Math.min(STAGES.length - 1, Math.floor(p * STAGES.length)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="pipeline"
      ref={sectionRef}
      className="relative bg-background"
      style={{ height: `${STAGES.length * 100}vh` }}
    >
      <div className="sticky top-0 flex h-screen flex-col overflow-hidden">
        {/* Header */}
        <div className="border-b border-border px-6 py-6 md:px-12">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
            <div className="min-w-0">
              <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                § 03 — Engineering in Motion
              </div>
              <h2 className="mt-1 truncate font-display text-xl font-semibold tracking-tight sm:text-2xl">
                The Production Pipeline
              </h2>
            </div>
            <div className="shrink-0 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              {String(active + 1).padStart(2, "0")} / {String(STAGES.length).padStart(2, "0")}
            </div>
          </div>
          {/* Progress rail */}
          <div className="mt-5 flex items-center gap-2">
            {STAGES.map((s, i) => (
              <div key={s.n} className="flex flex-1 items-center gap-2">
                <div
                  className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors duration-500 ${
                    i <= active ? "bg-primary" : "bg-border"
                  }`}
                />
                <div className="relative h-px flex-1 overflow-hidden bg-border">
                  <div
                    className="absolute inset-y-0 left-0 bg-primary transition-[width] duration-300 ease-out"
                    style={{
                      width: `${Math.max(0, Math.min(1, progress * STAGES.length - i)) * 100}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stage canvas */}
        <div className="relative grid flex-1 grid-cols-1 lg:grid-cols-2">
          {/* Image stack */}
          <div className="relative order-1 overflow-hidden border-b border-border lg:order-2 lg:border-b-0 lg:border-l">
            {STAGES.map((s, i) => (
              <div
                key={s.n}
                className="absolute inset-0 transition-all duration-700 ease-out"
                style={{
                  opacity: i === active ? 1 : 0,
                  transform: `scale(${i === active ? 1 : 1.05})`,
                }}
              >
                <img
                  src={s.img}
                  alt={s.title}
                  className="h-full w-full object-cover"
                  loading={i === 0 ? "eager" : "lazy"}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-background/0 to-background/30" />
                <div className="absolute bottom-6 right-6 font-mono text-[10px] uppercase tracking-[0.3em] text-foreground/70">
                  STG.{s.n} / {s.kicker}
                </div>
              </div>
            ))}
          </div>

          {/* Text panel */}
          <div className="relative order-2 flex items-center px-6 py-12 md:px-12 lg:order-1 lg:py-0">
            {STAGES.map((s, i) => (
              <div
                key={s.n}
                className="absolute inset-0 flex items-center px-6 transition-all duration-700 ease-out md:px-12"
                style={{
                  opacity: i === active ? 1 : 0,
                  transform: `translateY(${i === active ? 0 : 24}px)`,
                  pointerEvents: i === active ? "auto" : "none",
                }}
              >
                <div className="max-w-xl">
                  <div className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
                    Stage {s.n}
                  </div>
                  <h3 className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tight text-balance md:text-6xl">
                    {s.title}
                  </h3>
                  <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground md:text-lg">
                    {s.body}
                  </p>
                  <div className="mt-10 flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                    <span className="inline-block h-2 w-2 animate-pulse-dot rounded-full bg-accent" />
                    Process active
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
