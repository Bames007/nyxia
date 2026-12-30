// app/page.tsx
"use client";

/**
 * Nyxia — Home / Lookbook page
 * Stack: next/font (Parisienne + Inter Tight), framer-motion, lenis, lucide-react
 *
 * NOTE: add this to next.config.js if you use next/image with Unsplash:
 *   images: { remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }] }
 */

import { useEffect, useRef, type CSSProperties } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import Lenis from "lenis";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { Inter_Tight, Parisienne } from "next/font/google";

/* ────────────────────────────── fonts ────────────────────────────── */

const body = Inter_Tight({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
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

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.04 } },
};

/* ────────────────────────────── data ─────────────────────────────── */

type Plate = {
  no: string;
  name: string;
  family: string;
  volume: string;
  price: string;
  image: string;
  notes?: string[];
  blurb?: string;
};

const hero: Plate = {
  no: "I",
  name: "Oud Sépia",
  family: "Woody Amber",
  volume: "Extrait de Parfum · 50 ml",
  price: "€245",
  notes: ["Laotian Oud", "Saffron Threads", "Iris Butter", "Grey Amber"],
  blurb:
    "A dusk-coloured oud, softened with iris and left to settle on warm skin. Drawn from a single Laotian distillation — 214 bottles, numbered by hand in the atelier.",
  image:
    "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=1400&q=80",
};

const wall: Plate[] = [
  {
    no: "II",
    name: "Iris de Minuit",
    family: "Powdery Floral",
    volume: "Eau de Parfum · 50 ml",
    price: "€195",
    image:
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=1100&q=80",
  },
  {
    no: "III",
    name: "Fumée Blanche",
    family: "Smoky Resin",
    volume: "Eau de Parfum · 50 ml",
    price: "€215",
    image:
      "https://images.unsplash.com/photo-1587017539504-67cfbddac569?auto=format&fit=crop&w=1100&q=80",
  },
  {
    no: "IV",
    name: "Néroli Obscur",
    family: "Citrus Noir",
    volume: "Eau de Parfum · 50 ml",
    price: "€175",
    image:
      "https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=1100&q=80",
  },
];

const OFFSETS = ["0px", "clamp(0px, 3.5vw, 64px)", "clamp(0px, 7vw, 128px)"];

const TICKER = [
  "Oud",
  "Iris",
  "Saffron",
  "Grey Amber",
  "Néroli",
  "Birch Tar",
  "Violet",
  "Musk",
  "Cedar",
  "Labdanum",
];

/* ─────────────────────────── sub-components ──────────────────────── */

function WallPlate({ plate, offset }: { plate: Plate; offset: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [26, -26]);

  return (
    <motion.article
      className="nx-cell"
      style={{ "--offset": offset } as CSSProperties}
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="nx-frame">
        <div ref={ref} className="nx-frame-inner nx-ratio-34">
          <motion.div
            className="nx-img"
            style={{ y: reduce ? 0 : y, scale: 1.12 }}
          >
            <Image
              src={plate.image}
              alt={plate.name}
              fill
              sizes="(max-width: 860px) 92vw, 30vw"
              className="nx-img-el"
            />
          </motion.div>
        </div>
        <span className="nx-plate-badge">{plate.no}</span>
      </div>

      <div className="nx-caption">
        <div>
          <h4 className="nx-name">{plate.name}</h4>
          <p className="nx-family">{plate.family}</p>
        </div>
        <span className="nx-price">{plate.price}</span>
      </div>
    </motion.article>
  );
}

/* ─────────────────────────────── page ────────────────────────────── */

export default function Page() {
  const reduce = useReducedMotion();

  /* Lenis smooth scroll */
  useEffect(() => {
    if (reduce) return;
    const lenis = new Lenis({
      lerp: 0.09,
      wheelMultiplier: 0.9,
      smoothWheel: true,
    });
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, [reduce]);

  /* hero parallax */
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start end", "end start"],
  });
  const heroY = useTransform(heroProgress, [0, 1], [34, -34]);

  return (
    <>
      <style>{styles}</style>

      {/* ── nav ───────────────────────────────────────── */}
      <nav className={`nx-nav ${body.variable} ${script.variable}`}>
        <div className="nx-nav-inner">
          <a href="#" className="nx-logo">
            Nyxia
          </a>
          <ul className="nx-nav-links">
            <li>
              <a href="#lookbook">Lookbook</a>
            </li>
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
            Book a Visit <ArrowUpRight size={14} strokeWidth={1.5} />
          </a>
        </div>
      </nav>

      {/* ── lookbook section ──────────────────────────── */}
      <section
        id="lookbook"
        className={`nx-section ${body.variable} ${script.variable}`}
      >
        <div className="nx-bg" aria-hidden="true" />
        <div className="nx-grain" aria-hidden="true" />

        <div className="nx-wrap">
          {/* meta rail */}
          <motion.header
            className="nx-top"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.span variants={fadeUp}>Maison Nyxia</motion.span>
            <motion.span variants={fadeUp} className="nx-rule" />
            <motion.span variants={fadeUp}>Niche Perfumery</motion.span>
            <motion.span variants={fadeUp} className="nx-rule" />
            <motion.span variants={fadeUp} className="nx-top-end">
              Lookbook — Vol. I <i className="nx-top-dot" />
            </motion.span>
          </motion.header>

          {/* title */}
          <div className="nx-hero">
            <div className="nx-hero-title">
              <motion.span
                className="nx-hero-the"
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.9, ease: EASE }}
              >
                The
              </motion.span>
              <motion.h1
                className="nx-hero-main"
                initial={{ opacity: 0, y: 44 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 1.1, ease: EASE, delay: 0.08 }}
              >
                Lookbook
              </motion.h1>
              <motion.span
                className="nx-hero-index"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 1, ease: EASE, delay: 0.3 }}
              >
                ( 01 )
              </motion.span>
            </div>

            <motion.div
              className="nx-hero-side"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1, ease: EASE, delay: 0.15 }}
            >
              <p className="nx-lede">
                Four compositions, arranged like rooms in a quiet house. Each
                one a study in restraint — resins, petals and smoke, measured to
                the millilitre and numbered by hand.
              </p>
              <span className="nx-cue">
                <ArrowDown size={13} strokeWidth={1.5} /> Scroll the wall
              </span>
            </motion.div>
          </div>

          {/* feature plate */}
          <div className="nx-feature">
            <motion.div
              className="nx-feature-media"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 1.1, ease: EASE }}
            >
              <div className="nx-frame">
                <div ref={heroRef} className="nx-frame-inner nx-ratio-45">
                  <motion.div
                    className="nx-img"
                    style={{ y: reduce ? 0 : heroY, scale: 1.12 }}
                  >
                    <Image
                      src={hero.image}
                      alt={hero.name}
                      fill
                      priority
                      sizes="(max-width: 899px) 92vw, 58vw"
                      className="nx-img-el"
                    />
                  </motion.div>
                </div>

                <div className="nx-placard">
                  <span className="nx-placard-no">Plate I — Signature</span>
                  <span className="nx-placard-name">{hero.name}</span>
                  <span className="nx-placard-meta">{hero.volume}</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="nx-feature-copy"
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
            >
              <motion.span variants={fadeUp} className="nx-kicker">
                Extrait de Parfum
              </motion.span>
              <motion.h2 variants={fadeUp} className="nx-feature-name">
                {hero.name}
              </motion.h2>
              <motion.div variants={fadeUp} className="nx-hair" />

              <motion.span variants={fadeUp} className="nx-label">
                Olfactory Notes
              </motion.span>
              <motion.ul variants={fadeUp} className="nx-notes">
                {hero.notes?.map((n) => (
                  <li key={n}>
                    <span className="nx-dot" />
                    {n}
                  </li>
                ))}
              </motion.ul>

              <motion.p variants={fadeUp} className="nx-blurb">
                {hero.blurb}
              </motion.p>

              <motion.a variants={fadeUp} href="#" className="nx-link">
                Explore the composition
                <ArrowUpRight size={15} strokeWidth={1.5} />
              </motion.a>
            </motion.div>
          </div>

          {/* the wall */}
          <div className="nx-wall">
            <div className="nx-wall-head">
              <div>
                <span className="nx-kicker">The Wall</span>
                <h3 className="nx-wall-title">Three more studies</h3>
              </div>
              <span className="nx-count">03 — MMXXV</span>
            </div>

            <div className="nx-grid">
              {wall.map((p, i) => (
                <WallPlate key={p.name} plate={p} offset={OFFSETS[i]} />
              ))}
            </div>
          </div>

          {/* ticker */}
          <div className="nx-ticker" aria-hidden="true">
            <div className="nx-ticker-track">
              {[...TICKER, ...TICKER].map((word, i) => (
                <span key={i} className="nx-ticker-item">
                  {word}
                  <span className="nx-star">✦</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* closing band */}
        <motion.div
          className="nx-cta"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, ease: EASE }}
        >
          <div className="nx-cta-inner">
            <div>
              <span className="nx-kicker nx-kicker-light">The Atelier</span>
              <h3 className="nx-cta-title">Discover the collection</h3>
            </div>

            <a href="#" className="nx-cta-btn">
              Book a private consultation
              <ArrowUpRight size={16} strokeWidth={1.5} />
            </a>
          </div>
        </motion.div>
      </section>
    </>
  );
}

/* ────────────────────────────── styles ───────────────────────────── */

const styles = `
html.lenis, html.lenis body { height: auto; }
.lenis.lenis-smooth { scroll-behavior: auto !important; }
.lenis.lenis-stopped { overflow: hidden; }

html, body { margin: 0; padding: 0; }
* { box-sizing: border-box; }

/* ── nav ── */
.nx-nav {
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(233, 225, 214, 0.82);
  backdrop-filter: blur(14px) saturate(1.1);
  -webkit-backdrop-filter: blur(14px) saturate(1.1);
  border-bottom: 1px solid rgba(72, 30, 32, 0.12);
  font-family: var(--font-body), ui-sans-serif, system-ui, sans-serif;
}
.nx-nav-inner {
  max-width: 1440px;
  margin-inline: auto;
  padding: 1rem clamp(1.15rem, 5vw, 5rem);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
}
.nx-logo {
  font-family: var(--font-script), cursive;
  font-size: 1.85rem;
  line-height: 1;
  color: #481E20;
  text-decoration: none;
  letter-spacing: 0.01em;
}
.nx-nav-links {
  display: none;
  list-style: none;
  margin: 0;
  padding: 0;
  gap: 2.25rem;
}
.nx-nav-links a {
  font-size: 0.625rem;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: rgba(72, 30, 32, 0.7);
  text-decoration: none;
  transition: color 0.3s ease;
}
.nx-nav-links a:hover { color: #481E20; }
.nx-nav-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 1rem;
  border: 1px solid rgba(72, 30, 32, 0.32);
  font-size: 0.625rem;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: #481E20;
  text-decoration: none;
  transition: background 0.4s ease, color 0.4s ease, gap 0.4s ease;
}
.nx-nav-cta:hover {
  background: #481E20;
  color: #E9E1D6;
  gap: 0.85rem;
}
@media (min-width: 860px) {
  .nx-nav-links { display: flex; }
}

/* ── section ── */
.nx-section {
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
  -webkit-font-smoothing: antialiased;
  padding: clamp(2.5rem, 5vw, 5rem) var(--nx-pad) 0;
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

.nx-wrap { position: relative; z-index: 2; max-width: 1440px; margin-inline: auto; }

/* meta rail */
.nx-top {
  display: flex; align-items: center; gap: clamp(0.6rem, 1.5vw, 1.25rem);
  padding-bottom: 1rem; border-bottom: 1px solid var(--nx-hair);
  font-size: 0.625rem; letter-spacing: 0.3em; text-transform: uppercase;
  color: rgba(72, 30, 32, 0.58); white-space: nowrap;
}
.nx-rule { flex: 1 1 auto; height: 1px; background: var(--nx-hair); }
.nx-top-end { display: inline-flex; align-items: center; gap: 0.55rem; }
.nx-top-dot { width: 5px; height: 5px; border-radius: 999px; background: var(--nx-wine); opacity: 0.5; }
@media (max-width: 640px) {
  .nx-top > span:nth-child(3), .nx-top > span:nth-child(4) { display: none; }
  .nx-top { justify-content: space-between; }
}

/* title block */
.nx-hero {
  display: grid; grid-template-columns: 1fr; gap: clamp(1.25rem, 3vw, 3rem);
  align-items: end; padding: clamp(2.25rem, 5.5vw, 5rem) 0 clamp(2rem, 4vw, 3.5rem);
}
@media (min-width: 900px) {
  .nx-hero { grid-template-columns: minmax(0, 1.3fr) minmax(0, 0.7fr); }
}

.nx-hero-title { position: relative; display: flex; flex-direction: column; }
.nx-hero-the {
  font-family: var(--font-script), cursive;
  font-size: clamp(2.25rem, 5vw, 4rem);
  line-height: 0.8; color: rgba(72, 30, 32, 0.62);
  margin-left: 0.08em; margin-bottom: -0.06em;
}
.nx-hero-main {
  margin: 0;
  font-family: var(--font-script), cursive;
  font-weight: 400;
  font-size: clamp(5rem, 14vw, 13rem);
  line-height: 0.82;
  letter-spacing: 0.005em;
  color: var(--nx-wine);
}
.nx-hero-index {
  position: absolute; right: 0; top: 0.4rem;
  font-size: 0.625rem; letter-spacing: 0.34em; color: rgba(72, 30, 32, 0.42);
}
@media (max-width: 899px) { .nx-hero-index { display: none; } }

.nx-hero-side {
  display: flex; flex-direction: column; gap: 1.5rem;
  padding-bottom: clamp(0rem, 1vw, 0.75rem);
}
.nx-lede {
  margin: 0; max-width: 36ch;
  font-size: clamp(0.9rem, 1vw, 1.02rem); line-height: 1.78;
  color: rgba(72, 30, 32, 0.7);
}
.nx-cue {
  display: inline-flex; align-items: center; gap: 0.55rem;
  font-size: 0.625rem; letter-spacing: 0.3em; text-transform: uppercase;
  color: rgba(72, 30, 32, 0.5);
}

/* feature */
.nx-feature {
  display: grid; grid-template-columns: 1fr; gap: clamp(1.75rem, 4vw, 4.5rem);
  align-items: center; padding-top: clamp(1rem, 3vw, 2.5rem);
}
@media (min-width: 900px) {
  .nx-feature { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); }
}

.nx-feature-media { position: relative; }

.nx-frame {
  position: relative;
  padding: clamp(10px, 1.1vw, 18px);
  background: var(--nx-cream-hi);
  border: 1px solid var(--nx-hair);
  box-shadow: 0 40px 80px -52px rgba(49, 24, 30, 0.55);
  transition: border-color 0.6s ease;
}
.nx-frame:hover { border-color: rgba(72, 30, 32, 0.32); }

.nx-frame-inner { position: relative; overflow: hidden; background: var(--nx-sand); }
.nx-ratio-45 { aspect-ratio: 4 / 5; }
.nx-ratio-34 { aspect-ratio: 3 / 4; }

.nx-img { position: absolute; inset: 0; will-change: transform; }
.nx-img-el {
  object-fit: cover; object-position: center;
  filter: saturate(0.88) contrast(1.04);
  transition: transform 1.6s cubic-bezier(0.16, 1, 0.3, 1), filter 0.9s ease;
}
.nx-frame:hover .nx-img-el {
  transform: scale(1.05);
  filter: saturate(1.02) contrast(1.08);
}

/* museum placard */
.nx-placard {
  position: absolute;
  left: clamp(12px, 1.6vw, 26px);
  bottom: clamp(12px, 1.6vw, 26px);
  display: flex; flex-direction: column;
  min-width: 11.5rem;
  padding: 0.9rem 1.35rem 0.95rem;
  background: rgba(242, 236, 227, 0.9);
  border: 1px solid var(--nx-hair);
  backdrop-filter: blur(12px) saturate(1.1);
  -webkit-backdrop-filter: blur(12px) saturate(1.1);
}
.nx-placard-no {
  font-size: 0.5625rem; letter-spacing: 0.32em; text-transform: uppercase;
  color: rgba(72, 30, 32, 0.55);
}
.nx-placard-name {
  font-family: var(--font-script), cursive;
  font-size: clamp(1.9rem, 3vw, 2.75rem);
  line-height: 1; margin: 0.18rem 0 0.1rem;
}
.nx-placard-meta {
  font-size: 0.625rem; letter-spacing: 0.22em; text-transform: uppercase;
  color: rgba(72, 30, 32, 0.55);
}

/* feature copy */
.nx-feature-copy { display: flex; flex-direction: column; gap: 1.05rem; }
.nx-kicker {
  font-size: 0.625rem; letter-spacing: 0.32em; text-transform: uppercase;
  color: rgba(72, 30, 32, 0.55);
}
.nx-kicker-light { color: rgba(233, 225, 214, 0.55); }

.nx-feature-name {
  margin: 0;
  font-family: var(--font-script), cursive;
  font-weight: 400;
  font-size: clamp(3rem, 5.5vw, 5.25rem);
  line-height: 0.92;
}
.nx-hair { height: 1px; width: 100%; background: var(--nx-hair); }
.nx-label {
  font-size: 0.5625rem; letter-spacing: 0.32em; text-transform: uppercase;
  color: rgba(72, 30, 32, 0.45);
}

.nx-notes {
  list-style: none; margin: 0; padding: 0;
  display: flex; flex-direction: column; gap: 0.55rem;
}
.nx-notes li {
  display: flex; align-items: center; gap: 0.8rem;
  font-size: 0.75rem; letter-spacing: 0.2em; text-transform: uppercase;
  color: rgba(72, 30, 32, 0.72);
}
.nx-dot {
  flex: none; width: 4px; height: 4px; border-radius: 999px;
  background: var(--nx-wine); opacity: 0.45;
}

.nx-blurb {
  margin: 0.35rem 0 0; max-width: 42ch;
  font-size: 0.9375rem; line-height: 1.8;
  color: rgba(72, 30, 32, 0.68);
}

.nx-link {
  display: inline-flex; align-items: center; gap: 0.5rem;
  width: fit-content; margin-top: 0.4rem;
  padding-bottom: 0.4rem; border-bottom: 1px solid rgba(72, 30, 32, 0.3);
  font-size: 0.625rem; letter-spacing: 0.28em; text-transform: uppercase;
  color: var(--nx-wine); text-decoration: none;
  transition: gap 0.45s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.45s ease;
}
.nx-link:hover { gap: 0.95rem; border-color: var(--nx-wine); }

/* the wall */
.nx-wall { padding-top: clamp(4rem, 8vw, 7.5rem); }

.nx-wall-head {
  display: flex; align-items: flex-end; justify-content: space-between;
  flex-wrap: wrap; gap: 1.5rem;
  padding-bottom: 1.25rem; border-bottom: 1px solid var(--nx-hair);
}
.nx-wall-head > div { display: flex; flex-direction: column; gap: 0.5rem; }
.nx-wall-title {
  margin: 0;
  font-family: var(--font-script), cursive;
  font-weight: 400;
  font-size: clamp(2.5rem, 4.5vw, 4rem);
  line-height: 0.95;
}
.nx-count {
  font-size: 0.625rem; letter-spacing: 0.3em; text-transform: uppercase;
  color: rgba(72, 30, 32, 0.5); padding-bottom: 0.35rem;
}

.nx-grid {
  display: grid; grid-template-columns: 1fr;
  gap: clamp(2.5rem, 5vw, 4rem);
  padding-top: clamp(2.25rem, 4.5vw, 4rem);
}
@media (min-width: 860px) {
  .nx-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: clamp(1.5rem, 3vw, 3.5rem);
  }
  .nx-cell { margin-top: var(--offset, 0px); }
}

.nx-plate-badge {
  position: absolute; top: clamp(10px, 1.2vw, 20px); right: clamp(10px, 1.2vw, 20px);
  padding: 0.3rem 0.55rem;
  background: rgba(242, 236, 227, 0.92);
  border: 1px solid var(--nx-hair);
  font-size: 0.5625rem; letter-spacing: 0.28em; text-transform: uppercase;
  color: rgba(72, 30, 32, 0.6);
}

.nx-caption {
  display: flex; align-items: flex-start; justify-content: space-between;
  gap: 1rem; padding-top: 1.15rem;
}
.nx-name {
  margin: 0;
  font-family: var(--font-script), cursive;
  font-weight: 400;
  font-size: clamp(1.8rem, 2.4vw, 2.4rem);
  line-height: 1.02;
}
.nx-family {
  margin: 0.2rem 0 0;
  font-size: 0.625rem; letter-spacing: 0.28em; text-transform: uppercase;
  color: rgba(72, 30, 32, 0.5);
}
.nx-price {
  padding-top: 0.5rem;
  font-size: 0.6875rem; letter-spacing: 0.22em;
  color: rgba(72, 30, 32, 0.65); white-space: nowrap;
}

/* ticker */
.nx-ticker {
  margin: clamp(4rem, 8vw, 7.5rem) calc(-1 * var(--nx-pad)) 0;
  padding: clamp(1.1rem, 2vw, 1.6rem) 0;
  border-top: 1px solid var(--nx-hair);
  border-bottom: 1px solid var(--nx-hair);
  background: rgba(204, 183, 152, 0.28);
  overflow: hidden;
}
.nx-ticker-track {
  display: flex; align-items: center;
  gap: clamp(2.25rem, 4.5vw, 4rem);
  width: max-content;
  animation: nx-ticker 46s linear infinite;
  will-change: transform;
}
.nx-ticker-item {
  display: inline-flex; align-items: center;
  gap: clamp(2.25rem, 4.5vw, 4rem);
  font-size: 0.6875rem; letter-spacing: 0.34em; text-transform: uppercase;
  color: rgba(72, 30, 32, 0.72); white-space: nowrap;
}
.nx-star { font-size: 0.7em; opacity: 0.4; }
@keyframes nx-ticker {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}
@media (prefers-reduced-motion: reduce) {
  .nx-ticker-track { animation: none; }
}

/* closing band */
.nx-cta {
  margin: clamp(4rem, 8vw, 7.5rem) calc(-1 * var(--nx-pad)) 0;
  background: var(--nx-deep);
  color: var(--nx-cream);
}
.nx-cta-inner {
  max-width: 1440px; margin-inline: auto;
  padding: clamp(3rem, 7vw, 6rem) var(--nx-pad);
  display: flex; flex-wrap: wrap; align-items: flex-end;
  justify-content: space-between; gap: 2rem;
}
.nx-cta-title {
  margin: 0.5rem 0 0;
  font-family: var(--font-script), cursive;
  font-weight: 400;
  font-size: clamp(2.75rem, 6vw, 5.5rem);
  line-height: 0.92;
  color: var(--nx-cream);
}
.nx-cta-btn {
  display: inline-flex; align-items: center; gap: 0.7rem;
  padding: 1rem 1.75rem;
  border: 1px solid rgba(233, 225, 214, 0.35);
  font-size: 0.625rem; letter-spacing: 0.28em; text-transform: uppercase;
  color: var(--nx-cream); text-decoration: none;
  transition: background 0.5s ease, color 0.5s ease, border-color 0.5s ease, gap 0.5s ease;
}
.nx-cta-btn:hover {
  gap: 1.1rem;
  background: var(--nx-cream);
  border-color: var(--nx-cream);
  color: var(--nx-deep);
}
`;
