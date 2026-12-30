// app/page.tsx
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Star,
  Sparkles,
  Droplet,
  Timer,
  Leaf,
} from "lucide-react";
import { Inter_Tight, Parisienne } from "next/font/google";

/* ────────────────────────────── fonts ────────────────────────────── */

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

/* ───────────────────────────── motion ────────────────────────────── */

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/* ────────────────────────────── data ─────────────────────────────── */

const NOTES = ["Oud", "Iris", "Saffron", "Grey Amber", "Néroli"];

const STATS = [
  { icon: Droplet, label: "Extrait de Parfum", value: "50 ml" },
  { icon: Timer, label: "Sillage", value: "10–12 h" },
  { icon: Leaf, label: "Numbered", value: "214" },
];

/* ─────────────────────────────── page ────────────────────────────── */

export default function Hero() {
  const reduce = useReducedMotion();

  /** Shared entrance helper — staggered by index */
  const enter = (i: number) => ({
    initial: { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease: EASE, delay: 0.08 * i },
  });

  return (
    <main className={`nx-hero ${body.variable} ${script.variable}`}>
      <style>{styles}</style>

      <div className="nx-bg" aria-hidden="true" />
      <div className="nx-grain" aria-hidden="true" />

      {/* ── nav ─────────────────────────────────────── */}
      <nav className="nx-nav">
        <a href="#" className="nx-logo">
          Nyxia
        </a>
        <ul className="nx-nav-links">
          <li>
            <a href="#">Collection</a>
          </li>
          <li>
            <a href="#">Atelier</a>
          </li>
          <li>
            <a href="#">Journal</a>
          </li>
        </ul>
        <a href="#" className="nx-nav-cta">
          Book a visit <ArrowUpRight size={14} strokeWidth={1.5} />
        </a>
      </nav>

      {/* ── hero ────────────────────────────────────── */}
      <section className="nx-wrap">
        <div className="nx-hero-grid">
          {/* left column */}
          <div className="nx-copy">
            <motion.p className="nx-eyebrow" {...enter(0)}>
              <span className="nx-eyebrow-dot" />
              Niche Perfumery — Est. MMXXV
            </motion.p>

            <motion.h1 className="nx-title" {...enter(1)}>
              Nyxia
            </motion.h1>

            <motion.p className="nx-tagline" {...enter(2)}>
              Scent, composed like a memory.
            </motion.p>

            <motion.p className="nx-lede" {...enter(3)}>
              Five extraits, each a study in restraint — resins, petals and
              smoke, measured to the millilitre and numbered by hand in our
              atelier.
            </motion.p>

            <motion.ul className="nx-pills" {...enter(4)}>
              {NOTES.map((n) => (
                <li key={n} className="nx-pill">
                  <span className="nx-pill-dot" />
                  {n}
                </li>
              ))}
            </motion.ul>

            <motion.div className="nx-actions" {...enter(5)}>
              <a href="#" className="nx-btn-primary">
                Explore the collection
                <ArrowUpRight size={16} strokeWidth={1.5} />
              </a>
              <a href="#" className="nx-btn-ghost">
                <Sparkles size={14} strokeWidth={1.5} />
                Try the discovery set — €18
              </a>
            </motion.div>

            <motion.ul className="nx-stats" {...enter(6)}>
              {STATS.map(({ icon: Icon, label, value }) => (
                <li key={label} className="nx-stat">
                  <Icon size={16} strokeWidth={1.4} />
                  <span className="nx-stat-value">{value}</span>
                  <span className="nx-stat-label">{label}</span>
                </li>
              ))}
            </motion.ul>
          </div>

          {/* right column — product */}
          <motion.div
            className="nx-product"
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.2, ease: EASE, delay: 0.15 }}
          >
            <div className="nx-product-frame">
              <motion.div
                className="nx-product-img"
                animate={reduce ? undefined : { y: [0, -10, 0] }}
                transition={{
                  duration: 7,
                  ease: "easeInOut",
                  repeat: Infinity,
                }}
              >
                <Image
                  src="https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=1200&q=80"
                  alt="Nyxia — Oud Sépia, extrait de parfum"
                  fill
                  priority
                  sizes="(max-width: 959px) 92vw, 46vw"
                  className="nx-product-img-el"
                />
              </motion.div>

              <span className="nx-plate-chip">N°1 — Signature</span>

              <div className="nx-price-badge" aria-hidden="true">
                <span className="nx-price-badge-amount">€245</span>
                <span className="nx-price-badge-sub">50 ml · Extrait</span>
              </div>
            </div>

            <div className="nx-product-caption">
              <div>
                <h2 className="nx-product-name">Oud Sépia</h2>
                <p className="nx-product-family">Woody Amber · Laotian Oud</p>
              </div>
              <span className="nx-rating">
                <Star size={13} strokeWidth={1.5} fill="currentColor" />
                4.9 · 214
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── marquee ─────────────────────────────────── */}
      <div className="nx-marquee" aria-hidden="true">
        <div className="nx-marquee-track">
          {[...NOTES, ...NOTES].map((w, i) => (
            <span key={i} className="nx-marquee-item">
              {w}
              <span className="nx-star">✦</span>
            </span>
          ))}
        </div>
      </div>
    </main>
  );
}

/* ────────────────────────────── styles ───────────────────────────── */

const styles = `
html, body { margin: 0; padding: 0; }
* { box-sizing: border-box; }

.nx-hero {
  --nx-cream: #E9E1D6;
  --nx-cream-hi: #F2ECE3;
  --nx-sand: #CCB798;
  --nx-wine: #481E20;
  --nx-deep: #31181E;
  --nx-hair: rgba(72, 30, 32, 0.15);
  --nx-pad: clamp(1.15rem, 5vw, 5rem);

  position: relative;
  isolation: isolate;
  overflow: hidden;
  background: var(--nx-cream);
  color: var(--nx-wine);
  font-family: var(--font-body), ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
  font-weight: 300;
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  -webkit-font-smoothing: antialiased;
}

.nx-bg {
  position: absolute; inset: 0; z-index: 0; pointer-events: none;
  background:
    radial-gradient(120% 70% at 82% -6%, rgba(204, 183, 152, 0.42) 0%, rgba(204, 183, 152, 0) 58%),
    radial-gradient(90% 60% at 10% 108%, rgba(72, 30, 32, 0.12) 0%, rgba(72, 30, 32, 0) 62%),
    linear-gradient(180deg, #EFE9DF 0%, #E9E1D6 44%, #E3D9CB 100%);
}
.nx-grain {
  position: absolute; inset: 0; z-index: 3; pointer-events: none;
  opacity: 0.14; mix-blend-mode: multiply;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E");
}

/* ── nav ── */
.nx-nav {
  position: relative;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  padding: 1.1rem var(--nx-pad);
  border-bottom: 1px solid var(--nx-hair);
  font-family: var(--font-body), sans-serif;
}
.nx-logo {
  font-family: var(--font-script), cursive;
  font-size: 1.9rem;
  line-height: 1;
  color: var(--nx-wine);
  text-decoration: none;
}
.nx-nav-links {
  display: none;
  list-style: none;
  margin: 0; padding: 0;
  gap: 2rem;
}
.nx-nav-links a {
  font-size: 0.625rem;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: rgba(72, 30, 32, 0.7);
  text-decoration: none;
  transition: color 0.3s ease;
}
.nx-nav-links a:hover { color: var(--nx-wine); }
.nx-nav-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 1rem;
  border: 1px solid rgba(72, 30, 32, 0.32);
  font-size: 0.625rem;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: var(--nx-wine);
  text-decoration: none;
  transition: background 0.4s ease, color 0.4s ease, gap 0.4s ease;
}
.nx-nav-cta:hover {
  background: var(--nx-wine);
  color: var(--nx-cream);
  gap: 0.85rem;
}
@media (min-width: 860px) { .nx-nav-links { display: flex; } }
@media (max-width: 500px) { .nx-nav-cta { display: none; } }

/* ── layout ── */
.nx-wrap {
  position: relative;
  z-index: 2;
  max-width: 1440px;
  margin-inline: auto;
  padding-inline: var(--nx-pad);
  flex: 1 1 auto;
  display: flex;
  align-items: center;
}
.nx-hero-grid {
  width: 100%;
  display: grid;
  grid-template-columns: 1fr;
  gap: clamp(2rem, 5vw, 4rem);
  align-items: center;
  padding-block: clamp(2.5rem, 5vw, 4rem);
}
@media (min-width: 960px) {
  .nx-hero-grid {
    grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  }
}

/* ── copy ── */
.nx-copy { display: flex; flex-direction: column; gap: 1.25rem; }

.nx-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  margin: 0;
  font-size: 0.625rem;
  letter-spacing: 0.32em;
  text-transform: uppercase;
  color: rgba(72, 30, 32, 0.55);
}
.nx-eyebrow-dot {
  width: 6px; height: 6px;
  border-radius: 999px;
  background: var(--nx-wine);
  opacity: 0.55;
}

.nx-title {
  margin: 0;
  font-family: var(--font-script), cursive;
  font-weight: 400;
  font-size: clamp(5.5rem, 15vw, 12rem);
  line-height: 0.82;
  letter-spacing: 0.005em;
  color: var(--nx-wine);
}

.nx-tagline {
  margin: 0;
  font-family: var(--font-script), cursive;
  font-size: clamp(1.75rem, 3.5vw, 2.75rem);
  line-height: 1.05;
  color: var(--nx-wine);
}

.nx-lede {
  margin: 0;
  max-width: 46ch;
  font-size: clamp(0.9rem, 1vw, 1.02rem);
  line-height: 1.78;
  color: rgba(72, 30, 32, 0.7);
}

.nx-pills {
  list-style: none;
  margin: 0.25rem 0 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
}
.nx-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0.9rem;
  border-radius: 999px;
  background: rgba(242, 236, 227, 0.75);
  border: 1px solid var(--nx-hair);
  font-size: 0.625rem;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: rgba(72, 30, 32, 0.78);
  cursor: default;
  transition: background 0.35s ease, color 0.35s ease, border-color 0.35s ease, transform 0.35s ease;
}
.nx-pill:hover {
  background: var(--nx-wine);
  color: var(--nx-cream);
  border-color: var(--nx-wine);
  transform: translateY(-2px);
}
.nx-pill-dot {
  width: 5px; height: 5px;
  border-radius: 999px;
  background: currentColor;
  opacity: 0.5;
}

.nx-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.85rem;
  margin-top: 0.5rem;
}
.nx-btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 1rem 1.6rem;
  background: var(--nx-wine);
  color: var(--nx-cream);
  border: 1px solid var(--nx-wine);
  font-size: 0.625rem;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  text-decoration: none;
  transition: gap 0.45s cubic-bezier(0.16, 1, 0.3, 1), background 0.4s ease, border-color 0.4s ease;
}
.nx-btn-primary:hover {
  gap: 1rem;
  background: var(--nx-deep);
  border-color: var(--nx-deep);
}
.nx-btn-ghost {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 1rem 1.5rem;
  background: transparent;
  color: var(--nx-wine);
  border: 1px solid rgba(72, 30, 32, 0.24);
  font-size: 0.625rem;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  text-decoration: none;
  transition: background 0.4s ease, border-color 0.4s ease;
}
.nx-btn-ghost:hover {
  background: rgba(72, 30, 32, 0.06);
  border-color: rgba(72, 30, 32, 0.45);
}

.nx-stats {
  list-style: none;
  margin: 0.5rem 0 0;
  padding: 1.15rem 0 0;
  border-top: 1px solid var(--nx-hair);
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}
.nx-stat {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  color: rgba(72, 30, 32, 0.6);
}
.nx-stat svg {
  color: rgba(72, 30, 32, 0.55);
  margin-bottom: 0.35rem;
}
.nx-stat-value {
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--nx-wine);
}
.nx-stat-label {
  font-size: 0.5625rem;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: rgba(72, 30, 32, 0.5);
}

/* ── product ── */
.nx-product {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
}

.nx-product-frame {
  position: relative;
  display: flex;
  padding: clamp(10px, 1.2vw, 18px);
  background: var(--nx-cream-hi);
  border: 1px solid var(--nx-hair);
  box-shadow: 0 40px 80px -52px rgba(49, 24, 30, 0.55);
  aspect-ratio: 4 / 4.6;
  transition: border-color 0.6s ease;
}
.nx-product-frame:hover { border-color: rgba(72, 30, 32, 0.32); }

.nx-product-img {
  position: relative;
  flex: 1 1 auto;
  min-height: 0;
  overflow: hidden;
  background: var(--nx-sand);
  border: 1px solid var(--nx-hair);
}
.nx-product-img-el {
  object-fit: cover;
  object-position: center;
  filter: saturate(0.92) contrast(1.04);
  transition: transform 1.8s cubic-bezier(0.16, 1, 0.3, 1);
}
.nx-product-frame:hover .nx-product-img-el { transform: scale(1.05); }

.nx-plate-chip {
  position: absolute;
  top: clamp(16px, 2vw, 26px);
  left: clamp(16px, 2vw, 26px);
  padding: 0.4rem 0.7rem;
  background: rgba(242, 236, 227, 0.92);
  border: 1px solid var(--nx-hair);
  font-size: 0.5625rem;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: rgba(72, 30, 32, 0.7);
}

.nx-price-badge {
  position: absolute;
  right: clamp(-14px, -1vw, -8px);
  bottom: clamp(24px, 3vw, 40px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.1rem;
  width: clamp(92px, 9vw, 112px);
  aspect-ratio: 1;
  border-radius: 999px;
  background: var(--nx-wine);
  color: var(--nx-cream);
  box-shadow: 0 20px 40px -20px rgba(49, 24, 30, 0.6);
  transform: rotate(8deg);
}
.nx-price-badge-amount {
  font-family: var(--font-script), cursive;
  font-size: clamp(1.5rem, 2.5vw, 1.9rem);
  line-height: 1;
}
.nx-price-badge-sub {
  font-size: 0.5rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: rgba(233, 225, 214, 0.75);
}

.nx-product-caption {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.25rem 0.25rem 0;
}
.nx-product-name {
  margin: 0;
  font-family: var(--font-script), cursive;
  font-weight: 400;
  font-size: clamp(1.9rem, 3vw, 2.6rem);
  line-height: 1;
}
.nx-product-family {
  margin: 0.25rem 0 0;
  font-size: 0.625rem;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: rgba(72, 30, 32, 0.5);
}
.nx-rating {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.35rem 0.6rem;
  border: 1px solid var(--nx-hair);
  border-radius: 999px;
  font-size: 0.625rem;
  letter-spacing: 0.16em;
  color: rgba(72, 30, 32, 0.7);
  white-space: nowrap;
}
.nx-rating svg { color: #481E20; }

/* ── marquee ── */
.nx-marquee {
  position: relative;
  z-index: 2;
  margin-top: auto;
  padding: clamp(0.95rem, 1.6vw, 1.35rem) 0;
  border-top: 1px solid var(--nx-hair);
  background: rgba(204, 183, 152, 0.28);
  overflow: hidden;
}
.nx-marquee-track {
  display: flex;
  align-items: center;
  gap: clamp(2.25rem, 4.5vw, 4rem);
  width: max-content;
  animation: nx-marquee 46s linear infinite;
  will-change: transform;
}
.nx-marquee-item {
  display: inline-flex;
  align-items: center;
  gap: clamp(2.25rem, 4.5vw, 4rem);
  font-size: 0.6875rem;
  letter-spacing: 0.34em;
  text-transform: uppercase;
  color: rgba(72, 30, 32, 0.72);
  white-space: nowrap;
}
.nx-star {
  font-size: 0.7em;
  opacity: 0.4;
}
@keyframes nx-marquee {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}
@media (prefers-reduced-motion: reduce) {
  .nx-marquee-track { animation: none; }
}

/* ── responsive ── */
@media (max-width: 959px) {
  .nx-product { max-width: 560px; margin-inline: auto; }
  .nx-title { font-size: clamp(4.5rem, 20vw, 9rem); }
}
@media (max-width: 520px) {
  .nx-stats { grid-template-columns: 1fr 1fr; }
  .nx-stats li:last-child { display: none; }
}
`;
