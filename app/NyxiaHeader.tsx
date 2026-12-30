"use client";

import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Inter_Tight, Parisienne } from "next/font/google";
import { useCart } from "./cart-context";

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

const NAV_LINKS = [
  { label: "Hero", href: "#hero", code: "01" },
  { label: "Product View", href: "#product-view", code: "02" },
  { label: "Ingredients", href: "#ingredients", code: "03" },
];

export default function NyxiaHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { count, open: openCart, cartIconRef } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={`${body.variable} ${script.variable} fixed top-0 inset-x-0 z-40 pointer-events-none`}
        style={{ paddingInline: "clamp(1rem, 4vw, 4rem)", paddingTop: "1rem" }}
      >
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-3">
          {/* Brand Mark — bare script wordmark */}
          <a
            href="#hero"
            aria-label="Nyxia Essence Home"
            style={{ color: "#481E20" }}
            className="pointer-events-auto inline-flex items-baseline gap-1.5 transition-opacity duration-300 hover:opacity-80"
          >
            <span
              style={{
                fontFamily: "var(--font-script), 'Parisienne', cursive",
                lineHeight: 0.92,
                letterSpacing: "0.01em",
              }}
              className="text-[2.1rem] leading-none whitespace-nowrap"
            >
              Nyxia
            </span>
            <sup
              style={{
                fontFamily: "var(--font-body), 'Inter Tight', sans-serif",
              }}
              className="text-[8px] font-semibold opacity-55 translate-y-[-0.6rem]"
            >
              ®
            </sup>
          </a>

          {/* Desktop Centered Nav Placard */}
          <nav
            aria-label="Primary"
            style={{
              background: scrolled
                ? "rgba(242, 236, 227, 0.88)"
                : "rgba(242, 236, 227, 0.64)",
              borderColor: "rgba(72, 30, 32, 0.16)",
              color: "#481E20",
              fontFamily: "var(--font-body), 'Inter Tight', sans-serif",
            }}
            className="pointer-events-auto hidden md:flex items-center h-12 px-2 rounded-full border backdrop-blur-md shadow-[0_18px_40px_-28px_rgba(49,24,30,0.45)]"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group h-9 px-5 rounded-full inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.24em] whitespace-nowrap transition-colors duration-300 hover:bg-[#481E20] hover:text-[#E9E1D6]"
              >
                <span className="opacity-45 group-hover:opacity-75 text-[9px]">
                  {item.code}
                </span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          {/* Right Utility */}
          <div className="pointer-events-auto flex items-center gap-2">
            <a
              href="#product-view"
              style={{
                background: "#481E20",
                color: "#E9E1D6",
                fontFamily: "var(--font-body), 'Inter Tight', sans-serif",
              }}
              className="hidden sm:inline-flex items-center gap-1.5 h-12 px-5 rounded-full text-[10px] font-semibold uppercase tracking-[0.24em] whitespace-nowrap transition-transform duration-200 active:scale-95 hover:bg-[#31181E]"
            >
              <span>Explore</span>
              <ArrowUpRight size={13} strokeWidth={1.6} />
            </a>

            {/* Cart */}
            <button
              ref={cartIconRef}
              type="button"
              aria-label={`Open bag (${count} item${count === 1 ? "" : "s"})`}
              onClick={openCart}
              style={{
                background: scrolled
                  ? "rgba(242, 236, 227, 0.88)"
                  : "rgba(242, 236, 227, 0.62)",
                borderColor: "rgba(72, 30, 32, 0.18)",
                color: "#481E20",
              }}
              className="relative w-12 h-12 rounded-full border backdrop-blur-md flex items-center justify-center shadow-[0_18px_40px_-28px_rgba(49,24,30,0.45)] active:scale-95 transition-colors duration-300"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <path d="M3 6h18" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
              {count > 0 && (
                <span
                  style={{
                    background: "#481E20",
                    color: "#E9E1D6",
                  }}
                  className="absolute -top-1 -right-1 min-w-[18px] h-[18px] rounded-full text-[9px] font-bold flex items-center justify-center px-1"
                >
                  {count}
                </span>
              )}
            </button>

            {/* Menu toggle — mobile */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={
                open ? "Close navigation menu" : "Open navigation menu"
              }
              style={{
                background: "rgba(242, 236, 227, 0.88)",
                borderColor: "rgba(72, 30, 32, 0.18)",
                color: "#481E20",
              }}
              className="md:hidden w-12 h-12 rounded-full border backdrop-blur-md flex items-center justify-center shadow-[0_18px_40px_-28px_rgba(49,24,30,0.45)] active:scale-95 transition-transform"
            >
              {open ? (
                <X size={18} strokeWidth={1.6} />
              ) : (
                <Menu size={18} strokeWidth={1.6} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* ══════════ Mobile Full-Screen Placard Drawer ══════════
          Now centered vertically. The nav list sits in the middle
          of the viewport using my-auto, so it never collides with
          the header at the top or the small caption at the bottom.
          Footer text is absolutely positioned at the bottom edge. */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          style={{
            background: "rgba(49, 24, 30, 0.96)",
            color: "#E9E1D6",
            fontFamily: "var(--font-body), 'Inter Tight', sans-serif",
          }}
          className={`${body.variable} ${script.variable} fixed inset-0 z-30 md:hidden backdrop-blur-xl flex flex-col overflow-y-auto px-6`}
        >
          {/* nav list — vertically centered via my-auto */}
          <ul className="w-full max-w-[440px] mx-auto my-auto flex flex-col divide-y divide-[#E9E1D6]/15 border-y border-[#E9E1D6]/15">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="py-6 flex items-baseline justify-between gap-4"
                >
                  <span
                    style={{
                      fontFamily: "var(--font-script), 'Parisienne', cursive",
                    }}
                    className="text-[2.6rem] leading-none"
                  >
                    {item.label}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.28em] opacity-60 whitespace-nowrap">
                    {item.code}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          {/* footer caption pinned to bottom */}
          <div
            style={{
              position: "fixed",
              bottom: "2.5rem",
              left: "1.5rem",
              right: "1.5rem",
            }}
            className="flex items-center justify-between text-[10px] uppercase tracking-[0.26em] opacity-65 pointer-events-none"
          >
            <span>Nyxia Essence</span>
            <span>Eau de Parfum</span>
          </div>
        </div>
      )}
    </>
  );
}
