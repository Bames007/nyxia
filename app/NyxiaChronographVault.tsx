"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, RotateCcw } from "lucide-react";
import { Inter_Tight, Parisienne } from "next/font/google";
import { NYXIA_VARIANTS } from "./data/nyxia";

gsap.registerPlugin(ScrollTrigger);

const body = Inter_Tight({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const script = Parisienne({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
  display: "swap",
});

interface ScentSpecimen {
  id: string;
  plate: string;
  coords: string;
  title: string;
  subtitle: string;
  price: number;
  volume: string;
  accord: string;
  hours: string;
  notes: {
    top: string;
    heart: string;
    base: string;
  };
  fieldNotes: string;
  bottleImage: string;
  bgImage: string;
  gradient: string;
  dark: boolean;
  curves: {
    top: number;
    heart: number;
    base: number;
    drift: number;
  };
}

const SPECIMENS: ScentSpecimen[] = NYXIA_VARIANTS.map((v, idx) => {
  const presets = [
    {
      coords: "36.13° N · 05.35° W",
      accord: "Mineral Ivory",
      hours: "00h–12h",
      fieldNotes:
        "Sun-bleached flacon geometry paired with cool iris butter and dry cashmere musk.",
      curves: { top: 88, heart: 72, base: 94, drift: 18 },
    },
    {
      coords: "43.77° N · 11.25° E",
      accord: "Crushed Olive",
      hours: "00h–09h",
      fieldNotes:
        "Green fig sap and wild sage suspended over damp vetiver root and stone.",
      curves: { top: 96, heart: 84, base: 68, drift: 34 },
    },
    {
      coords: "37.98° N · 23.72° E",
      accord: "Kiln Sienna",
      hours: "02h–14h",
      fieldNotes:
        "Roasted tonka and blood orange peel held inside warm terracotta resin.",
      curves: { top: 74, heart: 92, base: 89, drift: 56 },
    },
    {
      coords: "35.18° N · 33.38° E",
      accord: "Saline Ink",
      hours: "04h–18h",
      fieldNotes:
        "Deep coastal teal, blue cypress, and smoked incense calibrated for night air.",
      curves: { top: 64, heart: 79, base: 98, drift: 78 },
    },
    {
      coords: "38.72° N · 09.13° W",
      accord: "Resin Gold",
      hours: "01h–16h",
      fieldNotes:
        "Saffron threads and late-harvest labdanum melting into ambered vanilla.",
      curves: { top: 82, heart: 95, base: 91, drift: 92 },
    },
  ];

  const p = presets[idx % presets.length];

  return {
    id: v.id,
    plate: `CAT. ${String(idx + 1).padStart(2, "0")}`,
    coords: p.coords,
    title: v.name,
    subtitle: v.subtitle,
    price: v.price,
    volume: v.size,
    accord: p.accord,
    hours: p.hours,
    notes: {
      top: v.notes.top.join(" · "),
      heart: v.notes.heart.join(" · "),
      base: v.notes.base.join(" · "),
    },
    fieldNotes: p.fieldNotes,
    bottleImage: v.bottleImage,
    bgImage: v.bgImage,
    gradient: v.bgGradient,
    dark: v.id === "teal",
    curves: p.curves,
  };
});

export default function NyxiaChronographVault() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLElement>(null);
  const bottleRef = useRef<HTMLImageElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const dialNeedleRef = useRef<SVGLineElement>(null);
  const arcRef = useRef<SVGCircleElement>(null);
  const tickerRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [qty, setQty] = useState(1);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, px: 0, py: 0 });
  const [phase, setPhase] = useState<"top" | "heart" | "base">("heart");
  const [addedFeedback, setAddedFeedback] = useState(false);

  const activeIndexRef = useRef(0);
  const count = SPECIMENS.length;
  const current = SPECIMENS[activeIndex];

  const ink = current.dark ? "#E9E1D6" : "#481E20";
  const inkSoft = current.dark
    ? "rgba(233, 225, 214, 0.72)"
    : "rgba(72, 30, 32, 0.72)";
  const inkMuted = current.dark
    ? "rgba(233, 225, 214, 0.52)"
    : "rgba(72, 30, 32, 0.52)";
  const hair = current.dark
    ? "rgba(233, 225, 214, 0.18)"
    : "rgba(72, 30, 32, 0.16)";
  const glass = current.dark
    ? "rgba(49, 24, 30, 0.42)"
    : "rgba(242, 236, 227, 0.66)";

  // Scroll-driven vault rotation (pinned 100dvh, zero React DOM thrashing)
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const circumference = 2 * Math.PI * 168;

    const ctx = gsap.context(() => {
      const trigger = ScrollTrigger.create({
        trigger: stageRef.current,
        start: "top top",
        end: `+=${count * 105}%`,
        pin: true,
        scrub: 0.7,
        anticipatePin: 1,
        onUpdate: (self) => {
          const total = self.progress * count;
          const nextIdx = Math.min(count - 1, Math.floor(total));
          const local = total - nextIdx;

          if (nextIdx !== activeIndexRef.current) {
            activeIndexRef.current = nextIdx;
            setActiveIndex(nextIdx);
            setQty(1);
          }

          // Astrolabe dial sweep
          const angle = self.progress * 360 - 90;
          if (dialNeedleRef.current) {
            gsap.set(dialNeedleRef.current, {
              rotation: angle,
              transformOrigin: "190px 190px",
            });
          }
          if (arcRef.current) {
            gsap.set(arcRef.current, {
              strokeDashoffset: circumference * (1 - self.progress),
            });
          }

          // Optical bottle depth roll inside the vault
          const curve = Math.sin(local * Math.PI);
          if (bottleRef.current) {
            gsap.set(bottleRef.current, {
              y: (local - 0.5) * -28,
              rotation: (local - 0.5) * 14,
              scale: 1 + curve * 0.045,
            });
          }
          if (bgRef.current) {
            gsap.set(bgRef.current, {
              scale: 1.06 - curve * 0.05,
              y: (local - 0.5) * 18,
            });
          }
          if (tickerRef.current) {
            gsap.set(tickerRef.current, {
              xPercent: -self.progress * 24,
            });
          }
        },
      });

      return () => trigger.kill();
    }, wrapperRef);

    return () => ctx.revert();
  }, [count]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -ny * 9,
      ry: nx * 11,
      px: nx * 18,
      py: ny * 14,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, px: 0, py: 0 });
  };

  const handleAdd = () => {
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1400);
  };

  const phaseValue =
    phase === "top"
      ? current.curves.top
      : phase === "heart"
        ? current.curves.heart
        : current.curves.base;

  return (
    <div
      ref={wrapperRef}
      className={`nx-vault-root w-full overflow-x-clip ${body.variable} ${script.variable}`}
    >
      <style>{vaultCss}</style>

      <section
        ref={stageRef}
        aria-label="Nyxia Specimen Vault"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          background: current.gradient,
          color: ink,
          fontFamily: "var(--font-body), 'Inter Tight', sans-serif",
        }}
        className="relative w-full h-[100vh] h-[100dvh] overflow-hidden transition-colors duration-700 flex flex-col justify-between select-none"
      >
        {/* Subtle studio grain + vertical registration hairline grid */}
        <div className="nx-vault-grain" aria-hidden="true" />
        <div
          className="nx-vault-gridlines"
          style={{ borderColor: hair }}
          aria-hidden="true"
        />

        {/* TOP INSTRUMENT BAR */}
        <header
          className="relative z-20 w-full max-w-[1440px] mx-auto pt-5 flex items-center justify-between gap-4"
          style={{ paddingInline: "clamp(1.15rem, 4.5vw, 4.5rem)" }}
        >
          <div className="flex items-center gap-4">
            <span
              style={{ color: inkMuted }}
              className="text-[10px] font-medium uppercase tracking-[0.28em] whitespace-nowrap"
            >
              {current.plate}
            </span>
            <span
              style={{ background: hair }}
              className="w-8 h-[1px] hidden sm:block"
            />
            <span
              style={{ color: inkSoft }}
              className="text-[10px] uppercase tracking-[0.22em] hidden sm:block whitespace-nowrap"
            >
              {current.coords}
            </span>
          </div>

          {/* Specimen Selector Index (clean typographic tabs, no dots/sparkles) */}
          <nav
            aria-label="Select perfume edition"
            className="flex items-center gap-1.5 sm:gap-2"
          >
            {SPECIMENS.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    activeIndexRef.current = idx;
                    setActiveIndex(idx);
                    setQty(1);
                  }}
                  style={{
                    color: active
                      ? current.dark
                        ? "#31181E"
                        : "#E9E1D6"
                      : inkSoft,
                    background: active ? ink : "transparent",
                    borderColor: hair,
                  }}
                  className="px-2.5 py-1.5 rounded-full border text-[10px] font-medium tracking-[0.18em] uppercase transition-colors duration-300 whitespace-nowrap"
                >
                  {String(idx + 1).padStart(2, "0")}
                </button>
              );
            })}
          </nav>
        </header>

        {/* CENTERPIECE: 3-PANE OPTICAL VAULT */}
        <div
          className="relative z-10 w-full max-w-[1440px] mx-auto my-auto grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-center"
          style={{ paddingInline: "clamp(1.15rem, 4.5vw, 4.5rem)" }}
        >
          {/* LEFT: Dossier Placard + Interactive Evaporation Phase Selector */}
          <aside
            style={{
              background: glass,
              borderColor: hair,
            }}
            className="hidden lg:flex lg:col-span-3 backdrop-blur-xl border rounded-[10px] p-7 flex-col gap-5 shadow-[0_40px_80px_-52px_rgba(49,24,30,0.55)]"
          >
            <div className="flex items-baseline justify-between">
              <span
                style={{ color: inkMuted }}
                className="text-[10px] uppercase tracking-[0.26em]"
              >
                {current.accord}
              </span>
              <span
                style={{ color: inkMuted }}
                className="text-[10px] uppercase tracking-[0.22em]"
              >
                {current.hours}
              </span>
            </div>

            <h1
              style={{
                fontFamily: "var(--font-script), cursive",
                lineHeight: 0.9,
              }}
              className="text-[clamp(2.8rem,3.8vw,3.9rem)] font-normal"
            >
              {current.title}
            </h1>

            <p
              style={{ color: inkSoft }}
              className="text-[0.9rem] font-light leading-[1.75]"
            >
              {current.fieldNotes}
            </p>

            {/* Interactive Evaporation Curve Switcher */}
            <div
              style={{ borderTop: `1px solid ${hair}` }}
              className="pt-4 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between">
                <span
                  style={{ color: inkMuted }}
                  className="text-[10px] uppercase tracking-[0.26em]"
                >
                  Diffusion Curve
                </span>
                <span className="text-[11px] font-medium tracking-[0.12em]">
                  {phaseValue}%
                </span>
              </div>

              <div className="grid grid-cols-3 gap-1.5">
                {(["top", "heart", "base"] as const).map((stage) => {
                  const selected = phase === stage;
                  return (
                    <button
                      key={stage}
                      type="button"
                      onClick={() => setPhase(stage)}
                      style={{
                        background: selected ? ink : "transparent",
                        color: selected
                          ? current.dark
                            ? "#31181E"
                            : "#E9E1D6"
                          : inkSoft,
                        borderColor: hair,
                      }}
                      className="py-2 rounded-full border text-[9px] uppercase tracking-[0.22em] transition-colors whitespace-nowrap"
                    >
                      {stage}
                    </button>
                  );
                })}
              </div>

              <p
                style={{ color: inkSoft }}
                className="text-[0.8125rem] font-light leading-[1.6]"
              >
                {current.notes[phase]}
              </p>
            </div>
          </aside>

          {/* CENTER: Perspective Optical Lens + Astrolabe SVG + Seated Bottle */}
          <div className="lg:col-span-6 relative flex flex-col items-center justify-center h-[54vh] lg:h-[78vh]">
            <div className="lg:hidden text-center mb-2">
              <span
                style={{ color: inkMuted }}
                className="text-[10px] uppercase tracking-[0.24em] block"
              >
                {current.plate} · {current.accord}
              </span>
              <h1
                style={{
                  fontFamily: "var(--font-script), cursive",
                  lineHeight: 0.92,
                }}
                className="text-[2.4rem] font-normal"
              >
                {current.title}
              </h1>
            </div>

            <div
              className="relative w-full h-full flex items-center justify-center"
              style={{ perspective: "1200px" }}
            >
              {/* Precision Astrolabe Ring behind the stage */}
              <svg
                viewBox="0 0 380 380"
                aria-hidden="true"
                className="pointer-events-none absolute w-[min(86vw,520px)] h-[min(86vw,520px)] opacity-65"
                style={{
                  transform: `translate3d(${tilt.px * -0.4}px, ${tilt.py * -0.4}px, 0)`,
                }}
              >
                <circle
                  cx="190"
                  cy="190"
                  r="168"
                  fill="none"
                  stroke={hair}
                  strokeWidth="1"
                />
                <circle
                  ref={arcRef}
                  cx="190"
                  cy="190"
                  r="168"
                  fill="none"
                  stroke={ink}
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 168}
                  strokeDashoffset={2 * Math.PI * 168}
                  transform="rotate(-90 190 190)"
                />
                <circle
                  cx="190"
                  cy="190"
                  r="134"
                  fill="none"
                  stroke={hair}
                  strokeWidth="0.75"
                  strokeDasharray="3 7"
                />
                <line
                  ref={dialNeedleRef}
                  x1="190"
                  y1="190"
                  x2="358"
                  y2="190"
                  stroke={ink}
                  strokeWidth="1"
                  opacity="0.55"
                />
              </svg>

              {/* 3D Tilt Stage holding blended driftwood & bottle */}
              <div
                className="relative h-full aspect-[2/3] max-w-full flex items-center justify-center transition-transform duration-300 ease-out"
                style={{
                  transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                  transformStyle: "preserve-3d",
                  WebkitMaskImage:
                    "linear-gradient(to right, transparent 0%, black 16%, black 84%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 9%, black 92%, transparent 100%)",
                  WebkitMaskComposite: "source-in",
                  maskImage:
                    "linear-gradient(to right, transparent 0%, black 16%, black 84%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 9%, black 92%, transparent 100%)",
                  maskComposite: "intersect",
                }}
              >
                <img
                  ref={bgRef}
                  src={current.bgImage}
                  alt={`${current.title} driftwood plinth`}
                  className="absolute inset-0 w-full h-full object-contain pointer-events-none will-change-transform"
                  style={{
                    transform: `translate3d(${tilt.px * 0.35}px, ${tilt.py * 0.35}px, -20px)`,
                  }}
                />

                <img
                  ref={bottleRef}
                  src={current.bottleImage}
                  alt={current.title}
                  className="
                    absolute z-10 object-contain object-bottom will-change-transform
                    w-[46%] h-[54%] bottom-[33.5%] left-[51%] -translate-x-1/2
                    lg:w-[57%] lg:h-[66%] lg:bottom-[23%] lg:left-[50.5%]
                  "
                  style={{
                    filter: "drop-shadow(0 28px 40px rgba(49, 24, 30, 0.34))",
                    transform: `translate3d(calc(-50% + ${tilt.px * 0.9}px), ${tilt.py * 0.8}px, 40px)`,
                  }}
                />
              </div>
            </div>
          </div>

          {/* RIGHT: Acquisition Placard (Single-line controls on all viewports) */}
          <aside
            style={{
              background: glass,
              borderColor: hair,
            }}
            className="lg:col-span-3 backdrop-blur-xl border rounded-[10px] p-5 lg:p-7 flex flex-col gap-4 lg:gap-5 shadow-[0_40px_80px_-52px_rgba(49,24,30,0.55)]"
          >
            <div className="flex items-center justify-between">
              <span
                style={{ color: inkMuted }}
                className="text-[10px] uppercase tracking-[0.26em]"
              >
                {current.subtitle}
              </span>
              <span
                style={{ color: inkMuted }}
                className="text-[10px] uppercase tracking-[0.18em] whitespace-nowrap"
              >
                {current.volume}
              </span>
            </div>

            <div className="hidden lg:flex flex-col gap-2.5 text-[0.84rem] font-light">
              <div className="flex justify-between gap-3">
                <span style={{ color: inkMuted }}>Top</span>
                <span className="text-right">{current.notes.top}</span>
              </div>
              <div className="flex justify-between gap-3">
                <span style={{ color: inkMuted }}>Heart</span>
                <span className="text-right">{current.notes.heart}</span>
              </div>
              <div className="flex justify-between gap-3">
                <span style={{ color: inkMuted }}>Base</span>
                <span className="text-right">{current.notes.base}</span>
              </div>
            </div>

            <div
              style={{ borderTop: `1px solid ${hair}` }}
              className="pt-3 lg:pt-4 flex items-baseline justify-between"
            >
              <span
                style={{ fontFamily: "var(--font-script), cursive" }}
                className="text-[2.3rem] leading-none"
              >
                ${current.price * qty}
              </span>
              <button
                type="button"
                onClick={() => setQty(1)}
                style={{ color: inkMuted }}
                className="inline-flex items-center gap-1.5 text-[9px] uppercase tracking-[0.22em] hover:opacity-100 opacity-75 whitespace-nowrap"
              >
                <RotateCcw size={11} strokeWidth={1.5} />
                Reset
              </button>
            </div>

            <div className="flex items-center gap-2.5">
              <div
                style={{
                  background: "#F2ECE3",
                  color: "#481E20",
                  borderColor: "rgba(72, 30, 32, 0.16)",
                }}
                className="h-[52px] shrink-0 flex items-center border rounded-full px-3.5 gap-3 text-[0.875rem] font-medium whitespace-nowrap"
              >
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="px-1 hover:opacity-60 transition-opacity"
                >
                  −
                </button>
                <span className="w-4 text-center">{qty}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQty((q) => q + 1)}
                  className="px-1 hover:opacity-60 transition-opacity"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                style={{
                  background: current.dark ? "#E9E1D6" : "#481E20",
                  color: current.dark ? "#31181E" : "#E9E1D6",
                }}
                className="flex-1 min-w-0 h-[52px] rounded-full px-5 inline-flex items-center justify-center gap-2 text-[10px] font-semibold uppercase tracking-[0.24em] whitespace-nowrap transition-transform duration-300 active:scale-[0.96]"
              >
                <span>{addedFeedback ? "Reserved" : "Acquire"}</span>
                <ArrowUpRight size={14} strokeWidth={1.5} />
              </button>
            </div>
          </aside>
        </div>

        {/* BOTTOM KINETIC CATALOGUE TICKER */}
        <footer
          style={{ borderTop: `1px solid ${hair}` }}
          className="relative z-20 w-full py-3.5 overflow-hidden"
        >
          <div
            ref={tickerRef}
            className="flex items-center gap-10 whitespace-nowrap will-change-transform"
            style={{ paddingInline: "clamp(1.15rem, 4.5vw, 4.5rem)" }}
          >
            {SPECIMENS.concat(SPECIMENS).map((s, i) => (
              <span
                key={`${s.id}-${i}`}
                style={{
                  color: s.id === current.id ? ink : inkMuted,
                }}
                className="inline-flex items-center gap-4 text-[10px] uppercase tracking-[0.3em]"
              >
                <span>{s.plate}</span>
                <span
                  style={{
                    fontFamily: "var(--font-script), cursive",
                    textTransform: "none",
                    letterSpacing: 0,
                  }}
                  className="text-[1.35rem] leading-none"
                >
                  {s.title}
                </span>
                <span>{s.accord}</span>
                <span style={{ color: hair }}>—</span>
              </span>
            ))}
          </div>
        </footer>
      </section>
    </div>
  );
}

const vaultCss = `
.nx-vault-grain {
  position: absolute;
  inset: 0;
  z-index: 2;
  pointer-events: none;
  opacity: 0.05;
  mix-blend-mode: overlay;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}

.nx-vault-gridlines {
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  background-image:
    linear-gradient(to right, currentColor 1px, transparent 1px);
  background-size: calc(100% / 6) 100%;
  opacity: 0.06;
}
`;
