// app/ProductView.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Droplets, Star, Leaf, ShieldCheck, Sun, Moon } from "lucide-react";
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

/* ── per-variant copy ── */
const VARIANT_META = {
  cream: {
    backdropWord: "NYXIA",
    kickerLeft: "Eau de Parfum",
    kickerRight: "Daily Scent Ritual",
    scriptSubhead: "Daily",
    editorialTitle: "SCENT\nRITUAL",
    editorialCopy:
      "A fragrance is not an instant statement. It is a quiet ritual. Consistency is the real signature.",
    footerLeft: "Day & Evening Wear",
    footerCenter: "Pure Notes · Lasting Trail",
    footerBadge: "Be Kind to Your Skin",
    blobColor: "#F2ECE3",
    archTint: "rgba(72, 30, 32, 0.14)",
    features: [
      { icon: Droplets, label: "Lingers\nSoftly" },
      { icon: Star, label: "Luminous\nTrail" },
      { icon: Leaf, label: "Botanical\nDistillates" },
      { icon: ShieldCheck, label: "Balanced\nBase" },
    ],
  },
  sage: {
    backdropWord: "BOTANICAL",
    kickerLeft: "Olive & Herb",
    kickerRight: "Freshness in Motion",
    scriptSubhead: "Green",
    editorialTitle: "LEAF\nRITUAL",
    editorialCopy:
      "Crushed herbs and coastal moss settle into warm skin without ever feeling heavy.",
    footerLeft: "All-Season Wear",
    footerCenter: "Cold-Pressed · Clean",
    footerBadge: "Botanical Reserve",
    blobColor: "#EEF0E6",
    archTint: "rgba(58, 72, 54, 0.18)",
    features: [
      { icon: Droplets, label: "Dewy\nOpening" },
      { icon: Star, label: "Crisp\nClarity" },
      { icon: Leaf, label: "Wild Sage\nExtract" },
      { icon: ShieldCheck, label: "Earthy\nAnchor" },
    ],
  },
  terracotta: {
    backdropWord: "SIENNA",
    kickerLeft: "Warm Spice",
    kickerRight: "Sun-Baked Depth",
    scriptSubhead: "Amber",
    editorialTitle: "CLAY\nRITUAL",
    editorialCopy:
      "Roasted tonka and citrus peel unfold slowly like terracotta warming at dusk.",
    footerLeft: "Golden Hour",
    footerCenter: "Small Batch · Macerated",
    footerBadge: "Warm Edition",
    blobColor: "#F2E2D8",
    archTint: "rgba(72, 30, 32, 0.18)",
    features: [
      { icon: Droplets, label: "Velvet\nDiffusion" },
      { icon: Star, label: "Spiced\nRadiance" },
      { icon: Leaf, label: "Resin\nInfusion" },
      { icon: ShieldCheck, label: "Deep\nHold" },
    ],
  },
  teal: {
    backdropWord: "NOCTURNE",
    kickerLeft: "Mineral Air",
    kickerRight: "After Dark",
    scriptSubhead: "Night",
    editorialTitle: "TIDE\nRITUAL",
    editorialCopy:
      "Saline mist and smoked incense cool on the pulse as evening settles in.",
    footerLeft: "Evening Wear",
    footerCenter: "Smoked · Mineral",
    footerBadge: "Night Archive",
    blobColor: "#DCE7E8",
    archTint: "rgba(233, 225, 214, 0.16)",
    features: [
      { icon: Droplets, label: "Cool\nMist" },
      { icon: Star, label: "Quiet\nProjection" },
      { icon: Leaf, label: "Sea\nCypress" },
      { icon: ShieldCheck, label: "Incense\nFinish" },
    ],
  },
  amber: {
    backdropWord: "SOLIS",
    kickerLeft: "Golden Resin",
    kickerRight: "Late Summer",
    scriptSubhead: "Solar",
    editorialTitle: "HONEY\nRITUAL",
    editorialCopy:
      "Saffron, honeyed labdanum, and vanilla wrap the silhouette in liquid warmth.",
    footerLeft: "Day to Night",
    footerCenter: "Golden · Rich",
    footerBadge: "Solar Reserve",
    blobColor: "#F5E7CE",
    archTint: "rgba(49, 24, 30, 0.16)",
    features: [
      { icon: Droplets, label: "Silky\nSillage" },
      { icon: Star, label: "Warm\nGlow" },
      { icon: Leaf, label: "Labdanum\nHarvest" },
      { icon: ShieldCheck, label: "Long\nWear" },
    ],
  },
} as const;

/* ═════════════════════════════════════════════════════════════════
   PLACE `flower.png` AT:  public/flower.png
   ═════════════════════════════════════════════════════════════════ */

export default function NyxiaProductView() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const bottleRef = useRef<HTMLImageElement>(null);
  const blobRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [qty, setQty] = useState(1);
  const activeIndexRef = useRef(0);

  const { addToCart } = useCart();

  const count = NYXIA_VARIANTS.length;
  const current = NYXIA_VARIANTS[activeIndex];
  const meta =
    VARIANT_META[current.id as keyof typeof VARIANT_META] ?? VARIANT_META.cream;

  const isDark = current.id === "teal";
  const inkPrimary = isDark ? "#E9E1D6" : "#481E20";
  const inkBody = isDark
    ? "rgba(233, 225, 214, 0.78)"
    : "rgba(72, 30, 32, 0.72)";
  const inkMuted = isDark
    ? "rgba(233, 225, 214, 0.58)"
    : "rgba(72, 30, 32, 0.55)";
  const hairRule = isDark
    ? "rgba(233, 225, 214, 0.18)"
    : "rgba(72, 30, 32, 0.15)";

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const trigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: `+=${count * 95}%`,
        pin: true,
        scrub: 0.65,
        anticipatePin: 1,
        onUpdate: (self) => {
          const totalPos = self.progress * count;
          const nextIndex = Math.min(count - 1, Math.floor(totalPos));
          const localProgress = totalPos - nextIndex;

          if (nextIndex !== activeIndexRef.current) {
            activeIndexRef.current = nextIndex;
            setActiveIndex(nextIndex);
            setQty(1);
          }

          if (progressRef.current) {
            gsap.set(progressRef.current, { scaleX: self.progress });
          }

          const rollAngle =
            localProgress < 0.35
              ? gsap.utils.interpolate(-28, 0, localProgress / 0.35)
              : gsap.utils.interpolate(0, 34, (localProgress - 0.35) / 0.65);

          const rollX =
            localProgress < 0.35
              ? gsap.utils.interpolate(-44, 0, localProgress / 0.35)
              : gsap.utils.interpolate(0, 48, (localProgress - 0.35) / 0.65);

          const rollY = Math.sin(localProgress * Math.PI) * -14;

          if (bottleRef.current) {
            gsap.set(bottleRef.current, {
              x: rollX,
              y: rollY,
              rotation: rollAngle,
              transformOrigin: "50% 88%",
            });
          }

          if (blobRef.current) {
            gsap.set(blobRef.current, {
              x: rollX * 0.35,
              rotation: rollAngle * 0.25,
            });
          }

          if (wordRef.current) {
            gsap.set(wordRef.current, {
              x: (localProgress - 0.5) * -60,
            });
          }
        },
      });

      return () => trigger.kill();
    }, wrapperRef);

    return () => ctx.revert();
  }, [count]);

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
        ref={sectionRef}
        aria-label="Product View"
        style={{
          background: current.bgGradient,
          color: inkPrimary,
          fontFamily: "var(--font-body), 'Inter Tight', sans-serif",
        }}
        className="relative w-full h-[100vh] h-[100dvh] overflow-hidden transition-colors duration-700 flex flex-col justify-between"
      >
        {/* grain */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.045] mix-blend-overlay z-[1]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          }}
        />
        <div
          className="pointer-events-none absolute -top-24 -right-20 w-[44vw] h-[44vh] rounded-full blur-3xl opacity-25 z-[1]"
          style={{ background: isDark ? "#0B2429" : "#31181E" }}
        />

        {/* backdrop word */}
        <div
          ref={wordRef}
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-0 top-[10%] lg:top-[6%] flex justify-center z-[2] will-change-transform"
        >
          <span
            style={{
              color: inkPrimary,
              opacity: isDark ? 0.14 : 0.16,
              fontFamily: "var(--font-body), 'Inter Tight', sans-serif",
              WebkitMaskImage:
                "linear-gradient(to bottom, black 20%, transparent 100%)",
              maskImage:
                "linear-gradient(to bottom, black 20%, transparent 100%)",
            }}
            className="text-[clamp(5.2rem,19vw,16.5rem)] font-light uppercase tracking-[0.14em] leading-[0.82] whitespace-nowrap"
          >
            {meta.backdropWord}
          </span>
        </div>

        {/* TOP BAR */}
        <header
          className="relative z-20 w-full max-w-[1440px] mx-auto pt-6 flex items-start justify-between gap-4"
          style={{ paddingInline: "clamp(1.15rem, 5vw, 5rem)" }}
        >
          <div className="flex flex-col gap-1.5">
            <span
              style={{ color: inkMuted }}
              className="text-[10px] font-semibold uppercase tracking-[0.26em] leading-[1.4]"
            >
              Product View · {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(count).padStart(2, "0")}
            </span>
            <span
              style={{ borderTop: `1px solid ${hairRule}` }}
              className="w-14 pt-1 text-[10px] uppercase tracking-[0.24em] opacity-75"
            >
              {meta.kickerLeft}
            </span>
          </div>

          <div className="flex items-center gap-3 text-right">
            <div className="flex flex-col gap-0.5">
              <span
                style={{ color: inkMuted }}
                className="text-[10px] font-medium uppercase tracking-[0.24em] leading-[1.4]"
              >
                {meta.kickerRight}
              </span>
              <span
                style={{ color: inkMuted }}
                className="text-[10px] uppercase tracking-[0.2em] leading-[1.4]"
              >
                {current.size}
              </span>
            </div>
            <span
              style={{ background: hairRule }}
              className="w-[1px] h-7 block"
            />
          </div>
        </header>

        {/* MAIN STAGE */}
        <div
          className="relative z-10 w-full max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-center my-auto"
          style={{ paddingInline: "clamp(1.15rem, 5vw, 5rem)" }}
        >
          {/* LEFT: Numbered feature stack */}
          <aside className="hidden lg:flex lg:col-span-3 flex-col gap-5">
            {meta.features.map(({ icon: Icon, label }, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <span
                  style={{
                    fontFamily: "var(--font-script), 'Parisienne', cursive",
                    color: inkPrimary,
                    opacity: 0.42,
                  }}
                  className="text-[1.75rem] leading-[0.9] w-8 shrink-0 pt-0.5"
                >
                  0{idx + 1}
                </span>

                <div
                  style={{
                    borderColor: hairRule,
                    background: isDark
                      ? "rgba(242, 236, 227, 0.08)"
                      : "rgba(242, 236, 227, 0.55)",
                  }}
                  className="w-11 h-11 rounded-full border backdrop-blur-sm flex items-center justify-center shrink-0"
                >
                  <Icon
                    size={16}
                    strokeWidth={1.5}
                    style={{ color: inkPrimary }}
                  />
                </div>

                <p
                  style={{ color: inkBody }}
                  className="text-[10px] font-medium uppercase tracking-[0.24em] leading-[1.45] whitespace-pre-line pt-3.5"
                >
                  {label}
                </p>
              </div>
            ))}
          </aside>

          {/* CENTER: Arch + Blob + Bottle + flower.png */}
          <div className="lg:col-span-6 relative flex items-center justify-center h-[50vh] lg:h-[66vh]">
            <div
              style={{ borderColor: hairRule }}
              className="relative w-[min(72vw,340px)] lg:w-[370px] h-full rounded-full border p-3 flex items-center justify-center"
            >
              <div
                style={{ background: meta.archTint }}
                className="relative w-full h-full rounded-full overflow-visible flex items-center justify-center"
              >
                {/* organic highlight */}
                <div
                  ref={blobRef}
                  aria-hidden="true"
                  style={{
                    background: meta.blobColor,
                    opacity: isDark ? 0.24 : 0.88,
                    borderRadius: "46% 54% 42% 58% / 55% 38% 62% 45%",
                    boxShadow: "0 28px 60px -30px rgba(49, 24, 30, 0.35)",
                  }}
                  className="w-[78%] h-[74%] blur-[1px] will-change-transform"
                />

                {/* rolling bottle */}
                <img
                  ref={bottleRef}
                  src={current.bottleImage}
                  alt={current.name}
                  className="absolute z-10 object-contain select-none will-change-transform h-[82%] lg:h-[94%] bottom-[2%]"
                  style={{
                    filter: "drop-shadow(0 24px 36px rgba(49, 24, 30, 0.28))",
                  }}
                />

                {/* SINGLE flower.png used for all variants */}
                <img
                  src="/flower.png"
                  alt=""
                  aria-hidden="true"
                  className="
                    pointer-events-none select-none absolute z-20
                    -bottom-8 -left-10 lg:-bottom-12 lg:-left-16
                    w-32 lg:w-44 h-auto
                  "
                  style={{
                    opacity: isDark ? 0.72 : 0.88,
                    transform: "rotate(-15deg)",
                    filter: isDark
                      ? "brightness(1.12) saturate(0.9)"
                      : "saturate(0.9) contrast(1.04)",
                    maskImage:
                      "radial-gradient(ellipse at 45% 55%, black 30%, transparent 72%)",
                    WebkitMaskImage:
                      "radial-gradient(ellipse at 45% 55%, black 30%, transparent 72%)",
                  }}
                />
              </div>
            </div>
          </div>

          {/* RIGHT: Editorial + purchase */}
          <aside className="lg:col-span-3 flex flex-col gap-4 lg:gap-6">
            <div className="flex flex-col gap-1">
              <span
                style={{
                  fontFamily: "var(--font-script), 'Parisienne', cursive",
                  color: inkPrimary,
                }}
                className="text-[clamp(2rem,3vw,2.75rem)] leading-[0.95] font-normal"
              >
                {meta.scriptSubhead}
              </span>
              <h2
                style={{ color: inkPrimary }}
                className="text-[clamp(1.35rem,2vw,2rem)] font-light uppercase tracking-[0.14em] leading-[1.08] whitespace-pre-line"
              >
                {meta.editorialTitle}
              </h2>
            </div>

            <p
              style={{ color: inkBody }}
              className="hidden lg:block text-[0.9375rem] font-light leading-[1.8] max-w-[30ch]"
            >
              {meta.editorialCopy}
            </p>

            {/* purchase card */}
            <div
              style={{
                background: isDark
                  ? "rgba(242, 236, 227, 0.10)"
                  : "rgba(242, 236, 227, 0.72)",
                borderColor: hairRule,
                borderRadius: "10px",
              }}
              className="backdrop-blur-md border p-4 lg:p-5 flex flex-col gap-3.5"
            >
              <div className="flex items-baseline justify-between gap-3">
                <span
                  style={{
                    fontFamily: "var(--font-script), 'Parisienne', cursive",
                    color: inkPrimary,
                    lineHeight: 1,
                  }}
                  className="text-[2rem]"
                >
                  {current.name}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-script), 'Parisienne', cursive",
                    color: inkPrimary,
                    lineHeight: 1,
                  }}
                  className="text-[1.4rem]"
                >
                  ${current.price * qty}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <div
                  style={{
                    borderColor: hairRule,
                    background: "#F2ECE3",
                    color: "#481E20",
                  }}
                  className="h-[46px] shrink-0 flex items-center border rounded-full px-3 gap-3 text-[0.875rem] font-medium whitespace-nowrap"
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
                    backgroundColor: isDark ? "#E9E1D6" : "#481E20",
                    color: isDark ? "#31181E" : "#E9E1D6",
                  }}
                  className="flex-1 min-w-0 h-[46px] rounded-full px-4 text-[10px] font-semibold uppercase tracking-[0.22em] whitespace-nowrap transition-all duration-300 hover:opacity-90 active:scale-[0.96]"
                >
                  Add to Bag
                </button>
              </div>
            </div>
          </aside>
        </div>

        {/* BOTTOM STRIP + PROGRESS */}
        <footer
          className="relative z-20 w-full max-w-[1440px] mx-auto pb-6 flex flex-col gap-3"
          style={{ paddingInline: "clamp(1.15rem, 5vw, 5rem)" }}
        >
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span
                style={{ color: inkMuted }}
                className="text-[10px] uppercase tracking-[0.22em] whitespace-nowrap"
              >
                {meta.footerLeft}
              </span>
              <span className="hidden sm:inline-flex items-center gap-2 opacity-70">
                <Sun size={13} strokeWidth={1.5} />
                <Moon size={13} strokeWidth={1.5} />
              </span>
            </div>

            <span
              style={{ color: inkMuted }}
              className="hidden md:block text-[10px] uppercase tracking-[0.28em]"
            >
              {meta.footerCenter}
            </span>

            <span
              style={{
                background: isDark ? "#E9E1D6" : "#481E20",
                color: isDark ? "#31181E" : "#E9E1D6",
                borderRadius: "6px",
              }}
              className="px-3.5 py-2 text-[9px] font-semibold uppercase tracking-[0.24em] whitespace-nowrap"
            >
              {meta.footerBadge}
            </span>
          </div>

          <div
            style={{ background: hairRule }}
            className="w-full h-[2px] rounded-full overflow-hidden"
          >
            <div
              ref={progressRef}
              style={{
                background: inkPrimary,
                transformOrigin: "left center",
                transform: "scaleX(0)",
              }}
              className="w-full h-full"
            />
          </div>
        </footer>
      </section>
    </div>
  );
}
