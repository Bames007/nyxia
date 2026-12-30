"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Inter_Tight, Parisienne } from "next/font/google";
import { NYXIA_VARIANTS } from "./data/nyxia";
import { useCart } from "./cart-context";

gsap.registerPlugin(ScrollTrigger);

/* ── fonts ── */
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

export default function NyxiaHero() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const bottleRef = useRef<HTMLImageElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [qty, setQty] = useState(1);
  const activeIndexRef = useRef(0);

  const { addToCart } = useCart();

  const current = NYXIA_VARIANTS[activeIndex];
  const isDark = current.id === "teal";
  const count = NYXIA_VARIANTS.length;

  const placardBg = isDark
    ? "rgba(242, 236, 227, 0.11)"
    : "rgba(242, 236, 227, 0.72)";
  const placardBorder = isDark
    ? "rgba(233, 225, 214, 0.22)"
    : "rgba(72, 30, 32, 0.15)";
  const inkPrimary = isDark ? "#E9E1D6" : "#481E20";
  const inkBody = isDark
    ? "rgba(233, 225, 214, 0.84)"
    : "rgba(72, 30, 32, 0.74)";
  const inkMuted = isDark
    ? "rgba(233, 225, 214, 0.62)"
    : "rgba(72, 30, 32, 0.56)";
  const hairRule = isDark
    ? "rgba(233, 225, 214, 0.16)"
    : "rgba(72, 30, 32, 0.15)";
  const accentRule = isDark
    ? "rgba(233, 225, 214, 0.38)"
    : "rgba(72, 30, 32, 0.26)";

  /* scroll experience */
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const trigger = ScrollTrigger.create({
        trigger: heroRef.current,
        start: "top top",
        end: `+=${count * 100}%`,
        pin: true,
        scrub: 0.6,
        anticipatePin: 1,
        onUpdate: (self) => {
          if (progressFillRef.current) {
            gsap.set(progressFillRef.current, { scaleX: self.progress });
          }
          const nextIndex = Math.min(
            count - 1,
            Math.floor(self.progress * count),
          );
          if (nextIndex !== activeIndexRef.current) {
            activeIndexRef.current = nextIndex;
            setActiveIndex(nextIndex);
            setQty(1);
          }
          const segProgress = (self.progress * count) % 1;
          const lift = Math.sin(segProgress * Math.PI);
          if (bottleRef.current) {
            gsap.set(bottleRef.current, {
              y: -lift * 10,
              scale: 1 + lift * 0.025,
            });
          }
          if (bgRef.current) {
            gsap.set(bgRef.current, { scale: 1.03 - lift * 0.03 });
          }
        },
      });
      return () => trigger.kill();
    }, wrapperRef);

    return () => ctx.revert();
  }, [count]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const tl = gsap.timeline();
    tl.fromTo(
      [bottleRef.current, bgRef.current],
      { opacity: 0.35, y: 12 },
      { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" },
      0,
    ).fromTo(
      [leftPanelRef.current, rightPanelRef.current],
      { opacity: 0.55, y: 8 },
      { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" },
      0,
    );
  }, [activeIndex]);

  const noteGroups: { label: string; items: string[] }[] = [
    { label: "Top", items: current.notes.top },
    { label: "Heart", items: current.notes.heart },
    { label: "Base", items: current.notes.base },
  ];

  const handleAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    addToCart(
      {
        variantId: current.id,
        name: current.name,
        subtitle: current.subtitle,
        price: current.price,
        bottleImage: current.bottleImage,
      },
      qty,
      e.currentTarget,
    );
    setQty(1);
  };

  return (
    <div
      ref={wrapperRef}
      className={`w-full overflow-x-clip ${body.variable} ${script.variable}`}
    >
      <section
        ref={heroRef}
        style={{
          background: current.bgGradient,
          color: inkPrimary,
          fontFamily: "var(--font-body), 'Inter Tight', sans-serif",
        }}
        className="relative w-full h-[100vh] h-[100dvh] overflow-hidden transition-colors duration-700 flex items-center justify-center"
      >
        {/* grain */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.045] mix-blend-overlay z-[1]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          }}
        />

        {/* 3-COLUMN STAGE */}
        <div
          className="relative z-10 w-full max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-center"
          style={{ paddingInline: "clamp(1rem, 4.5vw, 4.5rem)" }}
        >
          {/* ══════════ LEFT PANEL — Editorial column ══════════ */}
          <div
            ref={leftPanelRef}
            style={{
              background: placardBg,
              borderColor: placardBorder,
              boxShadow: "0 40px 80px -52px rgba(49, 24, 30, 0.55)",
              borderRadius: "10px",
            }}
            className="hidden lg:flex lg:col-span-3 backdrop-blur-md border p-8 flex-col gap-6 z-20"
          >
            {/* masthead number */}
            <div className="flex items-baseline justify-between">
              <div className="flex items-baseline gap-2">
                <span
                  style={{
                    fontFamily: "var(--font-script), 'Parisienne', cursive",
                    color: inkPrimary,
                    lineHeight: 0.82,
                  }}
                  className="text-[4.5rem] font-normal"
                >
                  {String(activeIndex + 1).padStart(2, "0")}
                </span>
                <span
                  style={{ color: inkMuted }}
                  className="text-[11px] font-medium uppercase tracking-[0.14em]"
                >
                  / {String(count).padStart(2, "0")}
                </span>
              </div>
            </div>

            {/* name + family */}
            <div>
              <h1
                style={{
                  fontFamily: "var(--font-script), 'Parisienne', cursive",
                  color: inkPrimary,
                  lineHeight: 0.92,
                }}
                className="text-[clamp(2.4rem,3.2vw,3rem)] font-normal"
              >
                {current.name}
              </h1>
              <p
                style={{ color: inkMuted }}
                className="text-[10px] font-semibold uppercase tracking-[0.16em] mt-2"
              >
                {current.subtitle}
              </p>
            </div>

            <div style={{ borderTop: `1px solid ${hairRule}` }} />

            {/* description */}
            <p
              style={{ color: inkBody }}
              className="text-[0.9375rem] font-light leading-[1.75]"
            >
              {current.scentVibe}
            </p>

            {/* pull quote */}
            <div
              style={{
                borderLeft: `2px solid ${accentRule}`,
                paddingLeft: "16px",
              }}
              className="flex flex-col gap-1"
            >
              <span
                style={{ color: inkMuted }}
                className="text-[10px] font-semibold uppercase tracking-[0.16em]"
              >
                Inside the bottle
              </span>
              <p
                style={{ color: inkBody }}
                className="text-[0.875rem] font-light italic leading-[1.55]"
              >
                {current.funFact}
              </p>
            </div>

            {/* progress */}
            <div className="mt-auto pt-3 flex flex-col gap-2">
              <span
                style={{ color: inkMuted }}
                className="text-[10px] font-medium uppercase tracking-[0.14em]"
              >
                Scroll to explore
              </span>
              <div
                style={{ background: hairRule }}
                className="w-full h-[2px] rounded-full overflow-hidden"
              >
                <div
                  ref={progressFillRef}
                  style={{
                    background: inkPrimary,
                    transformOrigin: "left center",
                    transform: "scaleX(0)",
                  }}
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>

          {/* ══════════ CENTER STAGE ══════════ */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center h-[52vh] lg:h-[94vh]">
            <div className="lg:hidden text-center mb-2">
              <span
                style={{ color: inkMuted }}
                className="text-[10px] font-semibold uppercase tracking-[0.14em] block"
              >
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(count).padStart(2, "0")} · {current.subtitle}
              </span>
              <h1
                style={{
                  fontFamily: "var(--font-script), 'Parisienne', cursive",
                  color: inkPrimary,
                  lineHeight: 0.92,
                }}
                className="text-[2.4rem] font-normal"
              >
                {current.name}
              </h1>
            </div>

            <div
              className="relative h-full aspect-[2/3] max-w-full flex items-center justify-center"
              style={{
                WebkitMaskImage:
                  "linear-gradient(to right, transparent 0%, black 16%, black 84%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 10%, black 92%, transparent 100%)",
                WebkitMaskComposite: "source-in",
                maskImage:
                  "linear-gradient(to right, transparent 0%, black 16%, black 84%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 10%, black 92%, transparent 100%)",
                maskComposite: "intersect",
              }}
            >
              <img
                ref={bgRef}
                src={current.bgImage}
                alt="Driftwood podium"
                className="absolute inset-0 w-full h-full object-contain pointer-events-none select-none will-change-transform"
              />

              {/* bottle */}
              <img
                ref={bottleRef}
                src={current.bottleImage}
                alt={current.name}
                className="
                  absolute z-10 object-contain object-bottom select-none will-change-transform
                  w-[50%] h-[60%] bottom-[34.5%] left-[51%] -translate-x-1/2
                  lg:w-[62%] lg:h-[72%] lg:bottom-[20%] lg:left-[50.5%]
                "
              />
            </div>
          </div>

          {/* ══════════ RIGHT PANEL — Composition sheet ══════════ */}
          <div
            ref={rightPanelRef}
            style={{
              background: placardBg,
              borderColor: placardBorder,
              boxShadow: "0 40px 80px -52px rgba(49, 24, 30, 0.55)",
              borderRadius: "10px",
            }}
            className="lg:col-span-3 backdrop-blur-md border p-6 lg:p-8 flex flex-col gap-4 lg:gap-6 z-20"
          >
            {/* header */}
            <div className="flex items-center justify-between gap-2">
              <span
                style={{ color: inkMuted }}
                className="text-[10px] font-semibold uppercase tracking-[0.16em] leading-[1.4]"
              >
                Composition
              </span>
              <span
                style={{ color: inkMuted }}
                className="text-[10px] font-medium uppercase tracking-[0.1em] leading-[1.4] whitespace-nowrap"
              >
                {current.size}
              </span>
            </div>

            <div style={{ borderTop: `1px solid ${hairRule}` }} />

            {/* notes — 3 cols mobile, ledger desktop */}
            <div className="grid grid-cols-3 lg:grid-cols-1 gap-4 lg:gap-0">
              {noteGroups.map(({ label, items }, i) => (
                <div
                  key={label}
                  className={i === 0 ? "" : "lg:border-t lg:pt-4"}
                  style={i === 0 ? undefined : { borderColor: hairRule }}
                >
                  <span
                    style={{ color: inkMuted }}
                    className="text-[10px] font-semibold uppercase tracking-[0.16em] block mb-1.5"
                  >
                    {label}
                  </span>
                  <p
                    style={{ color: inkPrimary }}
                    className="text-[12px] lg:text-[14px] font-normal leading-[1.5]"
                  >
                    {items.join(" · ")}
                  </p>
                </div>
              ))}
            </div>

            <div style={{ borderTop: `1px solid ${hairRule}` }} />

            {/* price */}
            <div className="flex items-baseline gap-2">
              <span
                style={{
                  fontFamily: "var(--font-script), 'Parisienne', cursive",
                  color: inkPrimary,
                  lineHeight: 1,
                }}
                className="text-[2.4rem] lg:text-[2.6rem] font-normal"
              >
                ${current.price * qty}
              </span>
            </div>

            {/* ── DESKTOP qty + add ── */}
            <div className="hidden lg:flex flex-col gap-3">
              <div
                className="flex items-center justify-between h-[44px]"
                style={{ borderTop: `1px solid ${hairRule}` }}
              >
                <span
                  style={{ color: inkMuted }}
                  className="text-[10px] font-semibold uppercase tracking-[0.16em]"
                >
                  Quantity
                </span>
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    style={{ color: inkPrimary }}
                    className="hover:opacity-60 transition-opacity duration-200 text-[16px]"
                  >
                    −
                  </button>
                  <span
                    style={{ color: inkPrimary }}
                    className="w-4 text-center text-[14px] font-medium"
                  >
                    {qty}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQty((q) => q + 1)}
                    style={{ color: inkPrimary }}
                    className="hover:opacity-60 transition-opacity duration-200 text-[16px]"
                  >
                    +
                  </button>
                </div>
              </div>

              <div style={{ borderTop: `1px solid ${hairRule}` }} />

              <button
                type="button"
                onClick={handleAdd}
                style={{
                  backgroundColor: isDark ? "#E9E1D6" : "#481E20",
                  color: isDark ? "#31181E" : "#E9E1D6",
                }}
                className="w-full h-[52px] rounded-full text-[10px] font-semibold uppercase tracking-[0.16em] whitespace-nowrap transition-all duration-300 hover:opacity-90 active:scale-[0.96]"
              >
                Add to bag
              </button>
            </div>

            {/* ── MOBILE compact row ── */}
            <div className="flex lg:hidden items-center gap-2.5">
              <div
                style={{
                  background: isDark ? "rgba(233, 225, 214, 0.08)" : "#F2ECE3",
                  borderColor: hairRule,
                  color: inkPrimary,
                }}
                className="h-[52px] shrink-0 flex items-center border rounded-full px-3.5 gap-3 text-[0.875rem] font-medium whitespace-nowrap"
              >
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="hover:opacity-60 transition-opacity duration-200 px-1"
                >
                  −
                </button>
                <span className="w-4 text-center">{qty}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQty((q) => q + 1)}
                  className="hover:opacity-60 transition-opacity duration-200 px-1"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                style={{
                  backgroundColor: isDark ? "#E9E1D6" : "#481E20",
                  color: isDark ? "#31181E" : "#E9E1D6",
                }}
                className="flex-1 min-w-0 h-[52px] rounded-full px-5 text-[10px] font-semibold uppercase tracking-[0.16em] whitespace-nowrap transition-all duration-300 hover:opacity-90 active:scale-[0.96]"
              >
                Add to bag
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
