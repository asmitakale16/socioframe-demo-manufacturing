import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import heroImg from "@/assets/hero-factory.jpg";
import labImg from "@/assets/innovation-lab.jpg";
import portraitImg from "@/assets/leadership-portrait.jpg";
import { CustomCursor } from "@/components/CustomCursor";
import { LoadingScreen } from "@/components/LoadingScreen";
import { Reveal, Counter } from "@/components/Reveal";
import { PipelineSection } from "@/components/PipelineSection";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nexa Industries — Engineering Tomorrow. Manufacturing Excellence." },
      { name: "description", content: "Advanced manufacturing and engineering solutions delivered with precision, innovation, and global reliability across 50+ countries." },
      { property: "og:title", content: "Nexa Industries — Engineering in Motion" },
      { property: "og:description", content: "Advanced manufacturing and engineering at global scale." },
    ],
  }),
  component: NexaHome,
});

const INDUSTRIES = [
  { n: "01", name: "Automotive", desc: "Powertrains, EV platforms, structural systems." },
  { n: "02", name: "Energy", desc: "Turbines, grid hardware, renewable infrastructure." },
  { n: "03", name: "Infrastructure", desc: "Heavy structural, civil engineering, rail." },
  { n: "04", name: "Technology", desc: "Precision enclosures, semiconductor tooling." },
  { n: "05", name: "Industrial Equipment", desc: "Robotics, automation, process machinery." },
];

const PRODUCTS = [
  { n: "01", t: "Industrial Components", d: "Precision-machined parts engineered for mission-critical assemblies." },
  { n: "02", t: "Custom Manufacturing", d: "Low to high-volume production tailored to specification." },
  { n: "03", t: "Engineering Services", d: "Design, simulation, prototyping, and validation under one roof." },
  { n: "04", t: "Automation Systems", d: "Robotic cells and integrated control architectures." },
  { n: "05", t: "Supply Chain Solutions", d: "End-to-end logistics with real-time visibility." },
];

const INNOVATION = [
  { t: "Research", d: "Materials science and applied engineering R&D." },
  { t: "Automation", d: "Self-correcting robotic production cells." },
  { t: "AI Integration", d: "Predictive quality, generative design, vision systems." },
  { t: "Advanced Engineering", d: "Multi-physics simulation and digital twins." },
  { t: "Smart Manufacturing", d: "Connected factories, real-time telemetry." },
];

const METRICS = [
  { v: 50, suffix: "+", label: "Countries Served" },
  { v: 500, suffix: "+", label: "Industrial Projects" },
  { v: 99.8, suffix: "%", label: "Quality Compliance" },
  { v: 20, suffix: "+", label: "Years Experience" },
];

const STORIES = [
  { c: "Customer 1", role: "Automotive OEM", quote: "Lead times dropped 38% after Nexa integrated their automation cell into our line.", metric: "-38% lead time" },
  { c: "Customer 2", role: "Energy Operator", quote: "Reliability beyond spec — three years of continuous operation, zero unplanned outages.", metric: "0 outages / 3y" },
  { c: "Customer 3", role: "Infrastructure", quote: "They engineered a structural system we couldn't source anywhere else.", metric: "+ Tier-1 supplier" },
  { c: "Customer 4", role: "Technology", quote: "Sub-micron tolerances, every single unit. The audit trail is the most rigorous we've seen.", metric: "100% yield" },
  { c: "Customer 5", role: "Industrial", quote: "A true engineering partner. They challenge our specifications and improve them.", metric: "12 patents co-filed" },
];

const FACILITIES = [
  { region: "North America", city: "Detroit / Houston / Toronto", type: "Manufacturing & Engineering" },
  { region: "Europe", city: "Stuttgart / Lyon / Rotterdam", type: "Engineering Centers" },
  { region: "Asia Pacific", city: "Singapore / Yokohama / Bengaluru", type: "Manufacturing & Distribution" },
  { region: "Middle East", city: "Dubai / Riyadh", type: "Distribution Network" },
];

function NexaHome() {
  return (
    <div className="relative min-h-screen bg-background text-foreground antialiased">
      <CustomCursor />
      <LoadingScreen />
      <Nav />
      <Hero />
      <BrandStatement />
      <PipelineSection />
      <Industries />
      <Products />
      <Innovation />
      <Metrics />
      <Stories />
      <Leadership />
      <Operations />
      <Contact />
      <Footer />
    </div>
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { l: "Technology", h: "#innovation", c: "EXPLORE" },
    { l: "Products", h: "#products", c: "VIEW" },
    { l: "Solutions", h: "#industries", c: "DISCOVER" },
    { l: "Contact", h: "#contact", c: "CONNECT" },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "border-b border-border bg-background/80 backdrop-blur-md" : ""
      }`}
    >
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-6 py-4 md:px-12">
        <a href="#top" data-cursor="HOME" className="flex min-w-0 items-center gap-3">
          <div className="grid h-7 w-7 shrink-0 place-items-center border border-foreground/60">
            <div className="h-2 w-2 bg-foreground" />
          </div>
          <span className="font-display text-sm font-bold uppercase tracking-[0.2em]">
            Nexa <span className="text-muted-foreground">Industries</span>
          </span>
        </a>
        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <a
              key={l.l}
              href={l.h}
              data-cursor={l.c}
              className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.l}
            </a>
          ))}
          <a
            href="#contact"
            data-cursor="CONNECT"
            className="border border-foreground px-4 py-2 font-mono text-[11px] uppercase tracking-[0.25em] text-foreground transition-colors hover:bg-foreground hover:text-background"
          >
            Request Consultation
          </a>
        </nav>
        <a
          href="#contact"
          className="lg:hidden font-mono text-[11px] uppercase tracking-[0.25em] text-foreground"
          data-cursor="CONNECT"
        >
          Connect →
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden bg-background">
      <img
        src={heroImg}
        alt="Advanced robotic manufacturing floor"
        className="absolute inset-0 h-full w-full object-cover opacity-50"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/40 to-background" />
      <div className="grid-lines absolute inset-0 opacity-40" />

      {/* Cinematic scan line */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent"
          style={{ animation: "scan 6s linear infinite" }}
        />
      </div>

      {/* HUD top bar */}
      <div className="absolute inset-x-0 top-24 hidden px-12 md:block">
        <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          <span>● LIVE / 04 FACILITIES</span>
          <span>LAT 47.6062° N / LON 122.3321° W</span>
          <span>SYS.v26.06</span>
        </div>
      </div>

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-6 pb-20 pt-32 md:px-12 md:pb-28">
        <Reveal>
          <div className="font-mono text-xs uppercase tracking-[0.4em] text-accent">
            § 01 — Nexa Industries
          </div>
        </Reveal>
        <Reveal delay={150}>
          <h1 className="mt-6 max-w-5xl font-display text-[clamp(2.75rem,8vw,7.5rem)] font-bold leading-[0.92] tracking-tight text-balance">
            Engineering Excellence
            <br />
            <span className="text-muted-foreground">At Industrial Scale.</span>
          </h1>
        </Reveal>
        <Reveal delay={300}>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Delivering advanced manufacturing solutions with precision, innovation, and reliability — engineered for the industries shaping tomorrow.
          </p>
        </Reveal>
        <Reveal delay={450}>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#products"
              data-cursor="VIEW"
              className="group inline-flex items-center gap-3 bg-foreground px-7 py-4 font-mono text-[11px] uppercase tracking-[0.25em] text-background transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              Explore Solutions
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a
              href="#contact"
              data-cursor="CONNECT"
              className="inline-flex items-center gap-3 border border-foreground/40 px-7 py-4 font-mono text-[11px] uppercase tracking-[0.25em] text-foreground transition-colors hover:border-foreground hover:bg-foreground/5"
            >
              Contact Team
            </a>
          </div>
        </Reveal>

        <Reveal delay={650}>
          <div className="mt-16 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-border pt-8 sm:grid-cols-4">
            {METRICS.map((m) => (
              <div key={m.label}>
                <div className="font-display text-3xl font-bold tracking-tight md:text-4xl">
                  <Counter to={m.v} suffix={m.suffix} />
                </div>
                <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.4em] text-muted-foreground">
        Scroll ↓ Begin Production
      </div>
    </section>
  );
}

function BrandStatement() {
  return (
    <section className="relative border-y border-border bg-surface py-32 md:py-48">
      <div className="mx-auto max-w-5xl px-6 text-center md:px-12">
        <Reveal>
          <div className="font-mono text-[10px] uppercase tracking-[0.4em] text-muted-foreground">
            § 02 — Manifesto
          </div>
        </Reveal>
        <Reveal delay={150}>
          <p className="mt-10 font-display text-[clamp(1.75rem,4.5vw,3.75rem)] font-medium leading-[1.1] tracking-tight text-balance">
            Great manufacturing is not built on machines.
            <br />
            <span className="text-muted-foreground">
              It is built on{" "}
              <span className="text-foreground">precision</span>,{" "}
              <span className="text-foreground">innovation</span>, and{" "}
              <span className="text-foreground">people</span>.
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function Industries() {
  const [active, setActive] = useState(0);
  return (
    <section id="industries" className="relative border-b border-border bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <Reveal>
          <SectionHeader num="§ 04" kicker="Industries" title="Where We Operate" />
        </Reveal>

        <div className="mt-16 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <ul className="border-t border-border">
              {INDUSTRIES.map((ind, i) => (
                <li key={ind.n}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    data-cursor="DISCOVER"
                    className={`group flex w-full items-center justify-between gap-6 border-b border-border py-6 text-left transition-colors md:py-8 ${
                      active === i ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <div className="flex min-w-0 items-baseline gap-6">
                      <span className="font-mono text-xs text-muted-foreground">{ind.n}</span>
                      <span className="truncate font-display text-2xl font-semibold tracking-tight md:text-4xl">
                        {ind.name}
                      </span>
                    </div>
                    <span
                      className={`shrink-0 font-mono text-[10px] uppercase tracking-[0.3em] transition-opacity ${
                        active === i ? "text-accent opacity-100" : "opacity-0"
                      }`}
                    >
                      Active →
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={150}>
            <div className="sticky top-32 border border-border bg-surface p-8 md:p-12">
              <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
                Vertical {INDUSTRIES[active].n}
              </div>
              <h3 className="mt-4 font-display text-3xl font-bold tracking-tight md:text-5xl">
                {INDUSTRIES[active].name}
              </h3>
              <p className="mt-6 text-muted-foreground">{INDUSTRIES[active].desc}</p>
              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-border pt-6 font-mono text-[10px] uppercase tracking-[0.25em]">
                <div>
                  <div className="text-foreground">ISO 9001</div>
                  <div className="text-muted-foreground">Certified</div>
                </div>
                <div>
                  <div className="text-foreground">AS9100</div>
                  <div className="text-muted-foreground">Compliant</div>
                </div>
                <div>
                  <div className="text-foreground">IATF 16949</div>
                  <div className="text-muted-foreground">Audited</div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Products() {
  return (
    <section id="products" className="relative border-b border-border bg-surface py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <Reveal>
          <SectionHeader num="§ 05" kicker="Capabilities" title="Products & Solutions" />
        </Reveal>
        <div className="mt-16 grid gap-px border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((p, i) => (
            <Reveal key={p.n} delay={i * 80}>
              <div
                data-cursor="VIEW"
                className="group relative flex h-full flex-col justify-between bg-background p-8 transition-colors hover:bg-surface-elevated md:p-10"
              >
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                    {p.n} / Capability
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-bold leading-tight tracking-tight md:text-3xl">
                    {p.t}
                  </h3>
                  <p className="mt-4 text-sm text-muted-foreground">{p.d}</p>
                </div>
                <div className="mt-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground transition-colors group-hover:text-accent">
                  <span>Learn more</span>
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </div>
                <div className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Innovation() {
  return (
    <section id="innovation" className="relative overflow-hidden border-b border-border bg-background py-24 md:py-32">
      <img
        src={labImg}
        alt="Innovation lab"
        className="absolute inset-0 h-full w-full object-cover opacity-25"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />
      <div className="relative mx-auto max-w-7xl px-6 md:px-12">
        <Reveal>
          <SectionHeader num="§ 06" kicker="Innovation Lab" title="Building the Next Decade." />
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <p className="max-w-2xl font-display text-2xl font-medium leading-snug tracking-tight text-balance md:text-3xl">
              Inside our research facilities, engineers and scientists co-develop the systems that will run global manufacturing — from autonomous quality vision to AI-assisted generative design.
            </p>
          </Reveal>
          <Reveal delay={150}>
            <div className="border-t border-border">
              {INNOVATION.map((x, i) => (
                <div
                  key={x.t}
                  data-cursor="EXPLORE"
                  className="group flex items-start justify-between gap-6 border-b border-border py-5 transition-colors hover:bg-foreground/5"
                >
                  <div className="flex min-w-0 items-baseline gap-5">
                    <span className="font-mono text-[10px] text-muted-foreground">
                      R&D.0{i + 1}
                    </span>
                    <div className="min-w-0">
                      <div className="font-display text-lg font-semibold tracking-tight">{x.t}</div>
                      <div className="text-sm text-muted-foreground">{x.d}</div>
                    </div>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-muted-foreground transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Metrics() {
  return (
    <section className="border-b border-border bg-surface py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <Reveal>
          <SectionHeader num="§ 07" kicker="Performance" title="Engineering at Scale." />
        </Reveal>
        <div className="mt-16 grid grid-cols-2 gap-px border border-border bg-border lg:grid-cols-4">
          {METRICS.map((m) => (
            <div key={m.label} className="flex flex-col justify-between bg-background p-8 md:p-12">
              <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                / Indicator
              </div>
              <div className="mt-10 font-display text-5xl font-bold tracking-tight md:text-7xl">
                <Counter to={m.v} suffix={m.suffix} />
              </div>
              <div className="mt-4 font-mono text-[11px] uppercase tracking-[0.25em] text-foreground">
                {m.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stories() {
  return (
    <section className="border-b border-border bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <Reveal>
          <SectionHeader num="§ 08" kicker="Field Reports" title="Client Success Stories" />
        </Reveal>
        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {STORIES.map((s, i) => (
            <Reveal key={s.c} delay={(i % 2) * 100}>
              <article
                data-cursor="VIEW"
                className="group flex h-full flex-col justify-between border border-border bg-surface p-8 transition-colors hover:border-accent/50 md:p-10"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                    <span>{s.c} / {s.role}</span>
                    <span className="text-accent">{s.metric}</span>
                  </div>
                  <p className="mt-8 font-display text-xl font-medium leading-snug tracking-tight md:text-2xl">
                    “{s.quote}”
                  </p>
                </div>
                <div className="mt-10 flex items-center justify-between border-t border-border pt-6 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                  <span>Case Study 0{i + 1}</span>
                  <span className="transition-transform group-hover:translate-x-1">Read →</span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Leadership() {
  return (
    <section className="border-b border-border bg-surface py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <Reveal>
          <SectionHeader num="§ 09" kicker="Leadership" title="The People Behind the Process." />
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden border border-border">
              <img
                src={portraitImg}
                alt="Leadership portrait"
                className="h-full w-full object-cover grayscale transition-all duration-700 hover:grayscale-0"
                loading="lazy"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-background to-transparent p-6 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                <span>Portrait / 2026</span>
                <span>NX.LDR.01</span>
              </div>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <div className="flex h-full flex-col justify-center">
              <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
                Chief Executive
              </div>
              <h3 className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl">
                Driving Innovation Through Engineering Excellence.
              </h3>
              <p className="mt-8 text-muted-foreground md:text-lg">
                Two decades of leading industrial transformation — from line automation to AI-enabled supply chains. The conviction is simple: technology serves engineering, engineering serves people, and people build what lasts.
              </p>
              <div className="mt-10 grid grid-cols-2 gap-6 border-t border-border pt-6">
                <div>
                  <div className="font-display text-2xl font-bold">User</div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                    Founder & CEO
                  </div>
                </div>
                <div>
                  <div className="font-display text-2xl font-bold">Est. 2005</div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                    Independent
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Operations() {
  return (
    <section className="border-b border-border bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <Reveal>
          <SectionHeader num="§ 10" kicker="Global Operations" title="A Network Engineered for Continuity." />
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            {/* Stylised globe SVG */}
            <div className="relative aspect-square border border-border bg-surface p-8">
              <svg viewBox="0 0 400 400" className="h-full w-full" fill="none" stroke="currentColor">
                <circle cx="200" cy="200" r="160" className="text-border" strokeWidth="1" />
                <ellipse cx="200" cy="200" rx="160" ry="60" className="text-border" strokeWidth="1" />
                <ellipse cx="200" cy="200" rx="160" ry="110" className="text-border" strokeWidth="1" />
                <ellipse cx="200" cy="200" rx="60" ry="160" className="text-border" strokeWidth="1" />
                <ellipse cx="200" cy="200" rx="110" ry="160" className="text-border" strokeWidth="1" />
                {/* facility dots */}
                {[
                  [120, 150], [260, 130], [310, 200], [180, 240], [240, 300], [90, 220], [200, 90],
                ].map(([x, y], i) => (
                  <g key={i}>
                    <circle cx={x} cy={y} r="4" className="text-accent" fill="currentColor" />
                    <circle cx={x} cy={y} r="12" className="text-accent" strokeWidth="1" opacity="0.4" />
                  </g>
                ))}
              </svg>
              <div className="absolute bottom-4 left-4 right-4 flex justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                <span>7 Regions</span>
                <span>● 24 Sites</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <ul className="border-t border-border">
              {FACILITIES.map((f, i) => (
                <li
                  key={f.region}
                  data-cursor="EXPLORE"
                  className="grid grid-cols-[auto_1fr_auto] items-center gap-6 border-b border-border py-6 md:py-8"
                >
                  <span className="font-mono text-[10px] text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <div className="font-display text-xl font-semibold tracking-tight md:text-2xl">
                      {f.region}
                    </div>
                    <div className="truncate font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                      {f.city}
                    </div>
                  </div>
                  <div className="shrink-0 text-right font-mono text-[10px] uppercase tracking-[0.25em] text-accent">
                    {f.type}
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <section id="contact" className="border-b border-border bg-surface py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <Reveal>
          <SectionHeader num="§ 11" kicker="Engage" title="Let's Build The Future Together." />
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <div>
              <p className="max-w-md text-lg text-muted-foreground">
                Partner with us for innovative manufacturing and engineering solutions. Tell us about your project — our team responds within one business day.
              </p>
              <div className="mt-12 space-y-6 border-t border-border pt-8 font-mono text-xs">
                <div>
                  <div className="text-muted-foreground">Email</div>
                  <div className="mt-1 text-foreground">engage@nexa.industries</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Headquarters</div>
                  <div className="mt-1 text-foreground">Pier 4, Industrial District<br />Seattle, WA 98101</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Operations</div>
                  <div className="mt-1 text-foreground">+1 (206) 555 0142<br />24/7 Industrial Support</div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="border border-border bg-background p-8 md:p-12"
            >
              {submitted ? (
                <div className="flex h-full flex-col items-start justify-center py-12">
                  <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
                    Transmission received
                  </div>
                  <p className="mt-4 font-display text-3xl font-semibold tracking-tight">
                    Thank you. A specialist will contact you within 24 hours.
                  </p>
                </div>
              ) : (
                <div className="grid gap-6 md:grid-cols-2">
                  <Field label="Name" id="name" />
                  <Field label="Company" id="company" />
                  <Field label="Email" id="email" type="email" />
                  <Field label="Phone" id="phone" type="tel" />
                  <div className="md:col-span-2">
                    <Field label="Project Type" id="ptype" placeholder="Custom manufacturing / Automation / Engineering services" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                      Message
                    </label>
                    <textarea
                      rows={4}
                      className="mt-2 block w-full resize-none border-0 border-b border-border bg-transparent py-2 text-base text-foreground placeholder:text-muted-foreground/60 focus:border-accent focus:outline-none focus:ring-0"
                    />
                  </div>
                  <div className="mt-6 flex flex-wrap items-center gap-4 md:col-span-2">
                    <button
                      type="submit"
                      data-cursor="CONNECT"
                      className="inline-flex items-center gap-3 bg-foreground px-7 py-4 font-mono text-[11px] uppercase tracking-[0.25em] text-background transition-colors hover:bg-primary hover:text-primary-foreground"
                    >
                      Request Consultation →
                    </button>
                    <a
                      href="mailto:engage@nexa.industries"
                      data-cursor="CONNECT"
                      className="inline-flex items-center gap-3 border border-foreground/40 px-7 py-4 font-mono text-[11px] uppercase tracking-[0.25em] text-foreground hover:border-foreground"
                    >
                      Contact Team
                    </a>
                  </div>
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  id,
  type = "text",
  placeholder,
}: {
  label: string;
  id: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground"
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        className="mt-2 block w-full border-0 border-b border-border bg-transparent py-2 text-base text-foreground placeholder:text-muted-foreground/60 focus:border-accent focus:outline-none focus:ring-0"
      />
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-3">
              <div className="grid h-7 w-7 shrink-0 place-items-center border border-foreground/60">
                <div className="h-2 w-2 bg-foreground" />
              </div>
              <span className="font-display text-sm font-bold uppercase tracking-[0.2em]">
                Nexa Industries
              </span>
            </div>
            <p className="mt-6 max-w-xs text-sm text-muted-foreground">
              Engineering tomorrow. Manufacturing excellence. Operating in 50+ countries since 2005.
            </p>
            <form className="mt-8 flex max-w-sm items-center border border-border">
              <input
                type="email"
                placeholder="Subscribe to operations briefing"
                className="flex-1 bg-transparent px-4 py-3 text-sm placeholder:text-muted-foreground/70 focus:outline-none"
              />
              <button
                type="button"
                data-cursor="CONNECT"
                className="border-l border-border px-4 py-3 font-mono text-[10px] uppercase tracking-[0.3em] hover:bg-foreground hover:text-background"
              >
                Join →
              </button>
            </form>
          </div>

          <FooterCol title="Navigation" items={["Home", "Pipeline", "Industries", "Products", "Contact"]} />
          <FooterCol title="Industries" items={INDUSTRIES.map((i) => i.name)} />
          <FooterCol title="Solutions" items={PRODUCTS.map((p) => p.t)} />
          <FooterCol
            title="Locations"
            items={["Detroit, US", "Stuttgart, DE", "Singapore", "Dubai, UAE", "Yokohama, JP"]}
          />
        </div>

        <div className="mt-16 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-t border-border pt-8 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          <span className="truncate">© 2026 Nexa Industries — All Systems Operational ●</span>
          <span className="shrink-0">Designed by SocioFrame & Co</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-foreground">
        {title}
      </div>
      <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
        {items.map((i) => (
          <li key={i}>
            <a href="#" data-cursor="EXPLORE" className="transition-colors hover:text-foreground">
              {i}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SectionHeader({ num, kicker, title }: { num: string; kicker: string; title: string }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-6 border-b border-border pb-6">
      <div className="min-w-0">
        <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          {num} — {kicker}
        </div>
        <h2 className="mt-3 font-display text-3xl font-bold leading-[1.05] tracking-tight text-balance md:text-5xl">
          {title}
        </h2>
      </div>
      <div className="hidden shrink-0 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground md:block">
        ● Nexa / 2026
      </div>
    </div>
  );
}
