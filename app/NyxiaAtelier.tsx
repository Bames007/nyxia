"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { Inter_Tight, Parisienne } from "next/font/google";

gsap.registerPlugin(ScrollTrigger);

/* ─────────────────────────── fonts ─────────────────────────── */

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

/* ─────────────────────────── data ─────────────────────────── */

const ATELIER_STEPS = [
  {
    no: "01",
    kicker: "Sourcing",
    title: "Harvest",
    body: "We work with nine growers across four continents. Oud from a single Laotian distiller, iris butter from a family farm outside Florence, resins gathered by hand after the first autumn rain.",
    details: ["Laos — Oud", "Italy — Iris", "Greece — Labdanum"],
    image:
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=1100&q=80",
    imageAlt: "Raw perfume materials",
  },
  {
    no: "02",
    kicker: "Extraction",
    title: "Distillation",
    body: "Each material is distilled on its own — never blended at the still. Slow hydro-distillation, low heat, long hours. The first hours carry the top notes; the last carry the depth.",
    details: ["Hydro-distillation", "Low heat", "48–72 hours"],
    image:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=1100&q=80",
    imageAlt: "Distillation stills",
  },
  {
    no: "03",
    kicker: "Composition",
    title: "Blending",
    body: "Five extraits, each built from twelve to eighteen raw materials. The perfumer rests every trial for thirty days before re-evaluating — a fragrance changes on skin as it ages.",
    details: ["12–18 materials", "30-day rest", "Trial by trial"],
    image:
      "https://images.unsplash.com/photo-1587017539504-67cfbddac569?auto=format&fit=crop&w=1100&q=80",
    imageAlt: "Hands blending perfume",
  },
  {
    no: "04",
    kicker: "Finishing",
    title: "Numbering",
    body: "Every bottle is filled, sealed, and hand-numbered in our atelier. 214 bottles per batch. The edition is closed when the last bottle leaves the room.",
    details: ["214 per batch", "Hand-numbered", "Closed editions"],
    image:
      "https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=1100&q=80",
    imageAlt: "Numbered perfume bottles",
  },
];

const INGREDIENTS = [
  {
    no: "01",
    name: "Oud Sépia",
    family: "Wood",
    origin: "Laos",
    note: "Distilled from a single Laotian source, aged three years in glass. Smoky, damp, slightly sweet.",
  },
  {
    no: "02",
    name: "Iris Butter",
    family: "Floral",
    origin: "Italy",
    note: "Cold-pressed from rhizomes grown outside Florence. Cool, powdered, faintly violet.",
  },
  {
    no: "03",
    name: "Saffron",
    family: "Spice",
    origin: "Iran",
    note: "Hand-harvested threads, sun-dried. Warm, sharp, almost medicinal.",
  },
  {
    no: "04",
    name: "Grey Amber",
    family: "Resin",
    origin: "Greece",
    note: "Labdanum gathered after the first autumn rains. Honeyed, dark, salty.",
  },
  {
    no: "05",
    name: "Néroli",
    family: "Citrus",
    origin: "Tunisia",
    note: "Steam-distilled orange blossom. Green, bitter-sweet, bright.",
  },
  {
    no: "06",
    name: "Birch Tar",
    family: "Smoke",
    origin: "Finland",
    note: "Slow-burned birch bark, collected by hand. Sharp, dry, a little medicinal.",
  },
];

const RITUAL_STEPS = [
  {
    no: "01",
    title: "Warm",
    body: "Apply to the pulse — wrist, neck, behind the ear. The skin's warmth opens the top notes and carries them into the room.",
  },
  {
    no: "02",
    title: "Wait",
    body: "Let it dry. The alcohol lifts and the heart arrives — usually within fifteen minutes. Do not reapply before then.",
  },
  {
    no: "03",
    title: "Return",
    body: "Three hours in, the base emerges: resins, woods, musks. This is the truest scent — the one that stays on a collar overnight.",
  },
];

/* ═══════════════════════════════════════════════════════════════════
   SECTION 1 — THE ATELIER
   ═══════════════════════════════════════════════════════════════════ */

export function NyxiaAtelier() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".nx-atelier-head-item", {
        y: 28,
        opacity: 0,
        duration: 0.95,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".nx-atelier-head",
          start: "top 84%",
          once: true,
        },
      });

      gsap.to(".nx-atelier-rail-fill", {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: ".nx-atelier-track",
          start: "top 65%",
          end: "bottom 75%",
          scrub: 0.6,
        },
      });

      gsap.utils.toArray<HTMLElement>(".nx-atelier-row").forEach((row) => {
        const content = row.querySelectorAll(".nx-atelier-anim");
        const img = row.querySelector<HTMLElement>(".nx-atelier-img");

        gsap.from(content, {
          y: 26,
          opacity: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: row,
            start: "top 80%",
            once: true,
          },
        });

        if (img) {
          gsap.fromTo(
            img,
            { yPercent: -6, scale: 1.07 },
            {
              yPercent: 6,
              scale: 1.07,
              ease: "none",
              scrollTrigger: {
                trigger: row,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.8,
              },
            },
          );
        }
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="atelier"
      className={`nx-section nx-atelier ${body.variable} ${script.variable}`}
    >
      <style>{sharedStyles + atelierStyles + mobileStyles}</style>
      <div className="nx-bg" aria-hidden="true" />
      <div className="nx-grain" aria-hidden="true" />

      <div className="nx-wrap">
        <header className="nx-head nx-atelier-head">
          <div className="nx-head-meta nx-atelier-head-item">
            <span className="nx-kicker">The Atelier</span>
            <span className="nx-meta-tag">04 Movements</span>
          </div>
          <h2 className="nx-title nx-atelier-head-item">Four movements</h2>
          <p className="nx-lede nx-atelier-head-item">
            No shortcuts, no substitutes. Each extrait passes through four rooms
            before it is allowed to sit on a shelf.
          </p>
        </header>

        <div className="nx-atelier-track">
          <div className="nx-atelier-rail" aria-hidden="true">
            <div className="nx-atelier-rail-fill" />
          </div>

          <div className="nx-atelier-steps">
            {ATELIER_STEPS.map((step, i) => (
              <article
                key={step.no}
                className={`nx-atelier-row ${i % 2 === 1 ? "is-reversed" : ""}`}
              >
                <div className="nx-atelier-content">
                  <div className="nx-atelier-marker nx-atelier-anim">
                    <span className="nx-atelier-number">{step.no}</span>
                    <span className="nx-kicker">{step.kicker}</span>
                  </div>
                  <h3 className="nx-atelier-step-title nx-atelier-anim">
                    {step.title}
                  </h3>
                  <p className="nx-atelier-step-body nx-atelier-anim">
                    {step.body}
                  </p>
                  <ul className="nx-atelier-details nx-atelier-anim">
                    {step.details.map((d) => (
                      <li key={d}>
                        <span className="nx-dot" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="nx-atelier-media nx-atelier-anim">
                  <div className="nx-atelier-frame">
                    <div className="nx-atelier-frame-inner">
                      <Image
                        src={step.image}
                        alt={step.imageAlt}
                        fill
                        sizes="(max-width: 860px) 92vw, 44vw"
                        className="nx-atelier-img"
                      />
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   SECTION 2 — THE INGREDIENTS
   ═══════════════════════════════════════════════════════════════════ */

export function NyxiaIngredients() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".nx-ingr-head-item", {
        y: 24,
        opacity: 0,
        duration: 0.9,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".nx-ingr-head",
          start: "top 85%",
          once: true,
        },
      });

      gsap.from(".nx-ingr-row", {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".nx-ingr-table",
          start: "top 82%",
          once: true,
        },
      });

      gsap.from(".nx-ingr-foot-rule", {
        scaleX: 0,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".nx-ingr-foot",
          start: "top 90%",
          once: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="ingredients"
      className={`nx-section nx-ingr ${body.variable} ${script.variable}`}
    >
      <style>{sharedStyles + ingredientsStyles + mobileStyles}</style>
      <div className="nx-bg" aria-hidden="true" />
      <div className="nx-grain" aria-hidden="true" />

      <div className="nx-wrap">
        <header className="nx-head nx-ingr-head">
          <div className="nx-head-meta nx-ingr-head-item">
            <span className="nx-kicker">The Raw Materials</span>
            <span className="nx-meta-tag">Index 01–06</span>
          </div>
          <h2 className="nx-title nx-ingr-head-item">Sourced by hand</h2>
          <p className="nx-lede nx-ingr-head-item">
            Nine growers, four continents. Every material is traceable to a
            single farm, a single harvest, or a single distiller.
          </p>
        </header>

        <div className="nx-ingr-table">
          {INGREDIENTS.map((item) => (
            <div key={item.no} className="nx-ingr-row">
              <span className="nx-ingr-no">{item.no}</span>

              <div className="nx-ingr-info">
                <h3 className="nx-ingr-name">{item.name}</h3>
                <div className="nx-ingr-tags">
                  <span className="nx-ingr-meta">{item.family}</span>
                  <span className="nx-ingr-meta">{item.origin}</span>
                </div>
              </div>

              <p className="nx-ingr-note">{item.note}</p>

              <ArrowUpRight
                size={16}
                strokeWidth={1.5}
                className="nx-ingr-arrow"
                aria-hidden="true"
              />
            </div>
          ))}
        </div>

        <div className="nx-ingr-foot">
          <span className="nx-ingr-foot-rule" />
          <p className="nx-ingr-foot-copy">
            Every batch is traceable. Ask for the ledger when you visit.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   SECTION 3 — THE RITUAL
   ═══════════════════════════════════════════════════════════════════ */

export function NyxiaRitual() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".nx-ritual-head-item", {
        y: 24,
        opacity: 0,
        duration: 0.9,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".nx-ritual-head",
          start: "top 85%",
          once: true,
        },
      });

      gsap.from(".nx-ritual-card", {
        y: 30,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".nx-ritual-grid",
          start: "top 82%",
          once: true,
        },
      });

      gsap.from(".nx-ritual-hairline", {
        scaleX: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".nx-ritual-grid",
          start: "top 78%",
          once: true,
        },
      });

      gsap.from(".nx-ritual-cta-inner > *", {
        y: 24,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".nx-ritual-cta",
          start: "top 85%",
          once: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="ritual"
      className={`nx-section nx-ritual ${body.variable} ${script.variable}`}
    >
      <style>{sharedStyles + ritualStyles + mobileStyles}</style>
      <div className="nx-bg" aria-hidden="true" />
      <div className="nx-grain" aria-hidden="true" />

      <div className="nx-wrap">
        <header className="nx-head nx-ritual-head">
          <div className="nx-head-meta nx-ritual-head-item">
            <span className="nx-kicker">The Ritual</span>
            <span className="nx-meta-tag">Application</span>
          </div>
          <h2 className="nx-title nx-ritual-head-item">How to wear</h2>
          <p className="nx-lede nx-ritual-head-item">
            Three principles, drawn from the atelier. Perfume is not a spray; it
            is a slow conversation with skin.
          </p>
        </header>

        <div className="nx-ritual-grid">
          {RITUAL_STEPS.map((step) => (
            <div key={step.no} className="nx-ritual-card">
              <div className="nx-ritual-top">
                <span className="nx-ritual-number">{step.no}</span>
                <span className="nx-ritual-hairline" />
              </div>
              <h3 className="nx-ritual-step-title">{step.title}</h3>
              <p className="nx-ritual-step-body">{step.body}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="nx-ritual-cta">
        <div className="nx-ritual-cta-inner">
          <div className="nx-ritual-cta-heading">
            <span className="nx-ritual-cta-kicker">The Discovery Set</span>
            <h3 className="nx-ritual-cta-title">Five extraits,</h3>
            <h3 className="nx-ritual-cta-title">one afternoon.</h3>
          </div>

          <div className="nx-ritual-cta-side">
            <p className="nx-ritual-cta-copy">
              Five 2 ml vials — one for each composition. Enough for a week of
              wearing, a season of deciding. €18, refunded on your first full
              bottle.
            </p>
            <a href="#discovery" className="nx-ritual-cta-btn">
              <span>Order the discovery set</span>
              <ArrowUpRight size={15} strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   STYLES
   ═══════════════════════════════════════════════════════════════════ */

const sharedStyles = `
.nx-section {
  --nx-cream: #E9E1D6;
  --nx-cream-hi: #F2ECE3;
  --nx-sand: #CCB798;
  --nx-wine: #481E20;
  --nx-deep: #31181E;
  --nx-hair: rgba(72, 30, 32, 0.15);
  --nx-pad: clamp(1.25rem, 5vw, 5rem);

  position: relative;
  isolation: isolate;
  overflow-x: clip;
  background: var(--nx-cream);
  color: var(--nx-wine);
  font-family: var(--font-body), ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
  font-weight: 300;
  -webkit-font-smoothing: antialiased;
}

.nx-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background:
    radial-gradient(120% 70% at 82% -6%, rgba(204, 183, 152, 0.42) 0%, rgba(204, 183, 152, 0) 58%),
    radial-gradient(90% 60% at 10% 108%, rgba(72, 30, 32, 0.12) 0%, rgba(72, 30, 32, 0) 62%),
    linear-gradient(180deg, #EFE9DF 0%, #E9E1D6 44%, #E3D9CB 100%);
}

.nx-grain {
  position: absolute;
  inset: 0;
  z-index: 3;
  pointer-events: none;
  opacity: 0.12;
  mix-blend-mode: multiply;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E");
}

.nx-wrap {
  position: relative;
  z-index: 2;
  max-width: 1440px;
  margin-inline: auto;
  padding: clamp(5rem, 10vw, 9rem) var(--nx-pad);
}

.nx-head {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  max-width: 720px;
  padding-bottom: clamp(2rem, 3.5vw, 3rem);
  border-bottom: 1px solid var(--nx-hair);
  margin-bottom: clamp(3.5rem, 7vw, 6.5rem);
}

.nx-head-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.nx-kicker {
  font-size: 0.625rem;
  letter-spacing: 0.32em;
  text-transform: uppercase;
  color: rgba(72, 30, 32, 0.58);
}

.nx-meta-tag {
  font-size: 0.5625rem;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: rgba(72, 30, 32, 0.48);
}

.nx-title {
  margin: 0;
  font-family: var(--font-script), cursive;
  font-weight: 400;
  font-size: clamp(3.25rem, 6.5vw, 5.25rem);
  line-height: 0.9;
  letter-spacing: 0.005em;
}

.nx-lede {
  margin: 0.25rem 0 0;
  font-size: clamp(0.95rem, 1.08vw, 1.0625rem);
  line-height: 1.8;
  color: rgba(72, 30, 32, 0.72);
  max-width: 52ch;
}

.nx-dot {
  flex: none;
  width: 5px;
  height: 5px;
  border-radius: 999px;
  background: var(--nx-wine);
  opacity: 0.45;
}
`;

const atelierStyles = `
.nx-atelier-track { position: relative; }

.nx-atelier-rail { display: none; }
@media (min-width: 860px) {
  .nx-atelier-rail {
    display: block;
    position: absolute;
    left: 50%;
    top: 2rem;
    bottom: 2rem;
    width: 1px;
    background: var(--nx-hair);
    transform: translateX(-50%);
  }
  .nx-atelier-rail-fill {
    width: 100%;
    height: 100%;
    background: rgba(72, 30, 32, 0.45);
    transform-origin: top center;
    transform: scaleY(0);
  }
}

.nx-atelier-steps {
  display: flex;
  flex-direction: column;
  gap: clamp(4.5rem, 9vw, 8.5rem);
}

.nx-atelier-row {
  display: grid;
  grid-template-columns: 1fr;
  gap: clamp(2rem, 4vw, 3.5rem);
  align-items: center;
}
@media (min-width: 860px) {
  .nx-atelier-row {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: clamp(3rem, 7vw, 7.5rem);
  }
  .nx-atelier-row.is-reversed .nx-atelier-media { order: -1; }
}

.nx-atelier-content {
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
  max-width: 46ch;
}

.nx-atelier-marker {
  display: inline-flex;
  align-items: baseline;
  gap: 1rem;
}

.nx-atelier-number {
  font-family: var(--font-script), cursive;
  font-size: clamp(3.5rem, 5.2vw, 5rem);
  line-height: 0.82;
  color: var(--nx-wine);
}

.nx-atelier-step-title {
  margin: 0;
  font-family: var(--font-script), cursive;
  font-weight: 400;
  font-size: clamp(2.4rem, 3.8vw, 3.4rem);
  line-height: 0.96;
}

.nx-atelier-step-body {
  margin: 0;
  font-size: 0.9375rem;
  line-height: 1.82;
  color: rgba(72, 30, 32, 0.74);
}

.nx-atelier-details {
  list-style: none;
  margin: 0.5rem 0 0;
  padding: 1.25rem 0 0;
  border-top: 1px solid var(--nx-hair);
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 1.75rem;
}
.nx-atelier-details li {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  font-size: 0.625rem;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: rgba(72, 30, 32, 0.66);
}

.nx-atelier-media { position: relative; }
.nx-atelier-frame {
  position: relative;
  padding: clamp(12px, 1.3vw, 20px);
  background: var(--nx-cream-hi);
  border: 1px solid var(--nx-hair);
  box-shadow: 0 40px 80px -52px rgba(49, 24, 30, 0.55);
  transition: border-color 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}
.nx-atelier-frame:hover { border-color: rgba(72, 30, 32, 0.34); }
.nx-atelier-frame-inner {
  position: relative;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  background: var(--nx-sand);
  border: 1px solid var(--nx-hair);
}
.nx-atelier-img {
  object-fit: cover;
  object-position: center;
  filter: saturate(0.92) contrast(1.04);
}
`;

const ingredientsStyles = `
.nx-ingr-table {
  display: flex;
  flex-direction: column;
  border-top: 1px solid var(--nx-hair);
}

.nx-ingr-row {
  display: grid;
  grid-template-columns: 2.5rem 1fr;
  column-gap: 1.25rem;
  row-gap: 0.5rem;
  align-items: baseline;
  padding: clamp(1.6rem, 2.6vw, 2.35rem) 0;
  border-bottom: 1px solid var(--nx-hair);
  transition: background 0.45s cubic-bezier(0.16, 1, 0.3, 1),
    padding-inline 0.45s cubic-bezier(0.16, 1, 0.3, 1);
}
@media (min-width: 860px) {
  .nx-ingr-row {
    grid-template-columns: 3.5rem minmax(180px, 1.15fr) minmax(0, 1.85fr) 2rem;
    column-gap: 2.5rem;
    align-items: center;
  }
  .nx-ingr-row:hover {
    background: rgba(242, 236, 227, 0.55);
    padding-inline: 1.25rem;
  }
}

.nx-ingr-no {
  font-family: var(--font-script), cursive;
  font-size: clamp(1.5rem, 1.9vw, 1.9rem);
  line-height: 1;
  color: rgba(72, 30, 32, 0.52);
}

.nx-ingr-info {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  min-width: 0;
}
.nx-ingr-name {
  margin: 0;
  font-family: var(--font-script), cursive;
  font-weight: 400;
  font-size: clamp(1.85rem, 2.5vw, 2.4rem);
  line-height: 0.98;
  color: var(--nx-wine);
}
.nx-ingr-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}
.nx-ingr-meta {
  font-size: 0.5625rem;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: rgba(72, 30, 32, 0.62);
  background: var(--nx-cream-hi);
  border: 1px solid var(--nx-hair);
  border-radius: 999px;
  padding: 0.32rem 0.7rem;
}

.nx-ingr-note {
  margin: 0.4rem 0 0;
  font-size: 0.9375rem;
  line-height: 1.78;
  color: rgba(72, 30, 32, 0.72);
  max-width: 54ch;
}
@media (min-width: 860px) {
  .nx-ingr-note {
    grid-column: 3;
    margin: 0;
  }
}

.nx-ingr-arrow {
  display: none;
  color: rgba(72, 30, 32, 0.35);
  justify-self: end;
  transition: color 0.4s ease, transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
}
@media (min-width: 860px) {
  .nx-ingr-arrow { display: block; }
  .nx-ingr-row:hover .nx-ingr-arrow {
    color: var(--nx-wine);
    transform: translate(3px, -3px);
  }
}

.nx-ingr-foot {
  margin-top: clamp(2.75rem, 5vw, 4.5rem);
  display: flex;
  flex-direction: column;
  gap: 1rem;
  align-items: flex-start;
}
.nx-ingr-foot-rule {
  display: block;
  width: 64px;
  height: 1px;
  background: rgba(72, 30, 32, 0.4);
  transform-origin: left center;
}
.nx-ingr-foot-copy {
  margin: 0;
  font-family: var(--font-script), cursive;
  font-size: clamp(1.45rem, 2vw, 1.85rem);
  line-height: 1.1;
  color: rgba(72, 30, 32, 0.72);
}
`;

const ritualStyles = `
.nx-ritual .nx-wrap {
  padding-bottom: clamp(4.5rem, 8vw, 7.5rem);
}

.nx-ritual-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
}
@media (min-width: 860px) {
  .nx-ritual-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: clamp(1.5rem, 2.5vw, 2.25rem);
  }
}

.nx-ritual-card {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  padding: clamp(2rem, 3.5vw, 3rem);
  background: rgba(242, 236, 227, 0.85);
  border: 1px solid var(--nx-hair);
  min-height: 360px;
  transition: border-color 0.5s ease, transform 0.55s cubic-bezier(0.16, 1, 0.3, 1),
    background 0.5s ease;
}
.nx-ritual-card:hover {
  border-color: rgba(72, 30, 32, 0.34);
  background: var(--nx-cream-hi);
  transform: translateY(-6px);
}

.nx-ritual-top {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.nx-ritual-number {
  font-family: var(--font-script), cursive;
  font-size: clamp(3.5rem, 5vw, 4.75rem);
  line-height: 0.82;
  color: var(--nx-wine);
}

.nx-ritual-hairline {
  display: block;
  width: 100%;
  height: 1px;
  background: var(--nx-hair);
  transform-origin: left center;
}

.nx-ritual-step-title {
  margin: 0;
  font-family: var(--font-script), cursive;
  font-weight: 400;
  font-size: clamp(2.35rem, 3.3vw, 2.9rem);
  line-height: 0.98;
}

.nx-ritual-step-body {
  margin: 0;
  font-size: 0.9375rem;
  line-height: 1.82;
  color: rgba(72, 30, 32, 0.74);
}

.nx-ritual-cta {
  position: relative;
  z-index: 2;
  background: var(--nx-deep);
  color: var(--nx-cream);
  border-top: 1px solid rgba(233, 225, 214, 0.12);
}

.nx-ritual-cta-inner {
  max-width: 1440px;
  margin-inline: auto;
  padding: clamp(4rem, 8vw, 7rem) var(--nx-pad);
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 2.5rem 4rem;
}

.nx-ritual-cta-kicker {
  display: block;
  font-size: 0.625rem;
  letter-spacing: 0.32em;
  text-transform: uppercase;
  color: rgba(233, 225, 214, 0.58);
  margin-bottom: 0.9rem;
}

.nx-ritual-cta-title {
  margin: 0;
  font-family: var(--font-script), cursive;
  font-weight: 400;
  font-size: clamp(3rem, 5.8vw, 4.75rem);
  line-height: 0.94;
  color: var(--nx-cream);
}

.nx-ritual-cta-side {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  max-width: 400px;
}

.nx-ritual-cta-copy {
  margin: 0;
  font-size: 0.9375rem;
  line-height: 1.8;
  color: rgba(233, 225, 214, 0.76);
}

.nx-ritual-cta-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  min-height: 53px;
  padding: 0 1.85rem;
  border-radius: 99px;
  background: var(--nx-cream);
  color: var(--nx-deep);
  border: 1px solid var(--nx-cream);
  font-size: 0.625rem;
  letter-spacing: 0.26em;
  text-transform: uppercase;
  text-decoration: none;
  white-space: nowrap;
  width: fit-content;
  transition: gap 0.45s cubic-bezier(0.16, 1, 0.3, 1),
    background 0.35s ease, color 0.35s ease;
}
.nx-ritual-cta-btn:hover {
  gap: 1.15rem;
  background: var(--nx-sand);
  border-color: var(--nx-sand);
}
.nx-ritual-cta-btn:active { transform: scale(0.96); }
`;

/* ─── Mobile refinements (all three sections) ─── */

/* ─── Mobile refinements (all three sections) ─── */

const mobileStyles = `
@media (max-width: 859px) {
  /* ── shared ── */
  .nx-wrap {
    padding-block: clamp(3.5rem, 12vw, 5rem);
  }
  .nx-head {
    padding-bottom: 1.5rem;
    margin-bottom: clamp(2.5rem, 8vw, 4rem);
  }
  .nx-title {
    font-size: clamp(2.75rem, 12vw, 4rem);
    line-height: 1;
  }
  .nx-lede {
    font-size: 0.9375rem;
    line-height: 1.72;
  }

  /* ── atelier ── */

  /* FIX 1: content was capped at 46ch → left-aligned narrow strip
     with empty space on the right at any viewport wider than ~460px.
     Remove the cap so content fills the full column. */
  .nx-atelier-content {
    max-width: none;
  }

  /* FIX 2: row gap was smaller than the desktop base (24px vs 32px)
     → felt cramped. Use a larger min so content↔image separation
     reads clearly. */
  .nx-atelier-row {
    gap: clamp(2rem, 6vw, 2.75rem);
  }

  /* FIX 3: 4/3 image was too short and made the whole row feel
     squished. Use the base 4/5 for a taller, more impactful image,
     but cap the height so tablets don't get 800px-tall banners. */
  .nx-atelier-frame-inner {
    aspect-ratio: 4 / 5;
    max-height: 460px;
  }

  .nx-atelier-steps {
    gap: clamp(3rem, 11vw, 5rem);
  }
  .nx-atelier-marker {
    gap: 0.75rem;
  }
  .nx-atelier-number {
    font-size: clamp(3.25rem, 14vw, 4.25rem);
  }
  .nx-atelier-step-title {
    font-size: clamp(2.25rem, 9vw, 2.85rem);
  }
  .nx-atelier-step-body {
    font-size: 0.9375rem;
    line-height: 1.75;
  }
  .nx-atelier-details {
    padding-top: 1rem;
    gap: 0.75rem 1.25rem;
  }
  .nx-atelier-details li {
    font-size: 0.5625rem;
    letter-spacing: 0.2em;
  }

  /* ── ingredients ──
     The note was falling into the 2.5rem number column.
     Force it to span both columns on mobile. */
  .nx-ingr-row {
    padding-block: clamp(1.25rem, 4.5vw, 1.75rem);
    row-gap: 0.85rem;
    column-gap: 1rem;
  }
  .nx-ingr-note {
    grid-column: 1 / -1;
    margin: 0;
    font-size: 0.9375rem;
    line-height: 1.72;
    max-width: none;
  }
  .nx-ingr-info {
    gap: 0.55rem;
  }
  .nx-ingr-name {
    font-size: clamp(1.75rem, 7vw, 2.15rem);
  }
  .nx-ingr-meta {
    font-size: 0.5rem;
    padding: 0.28rem 0.6rem;
    letter-spacing: 0.22em;
  }
  .nx-ingr-no {
    font-size: clamp(1.4rem, 5vw, 1.75rem);
  }
  .nx-ingr-foot {
    margin-top: clamp(2rem, 7vw, 3rem);
  }
  .nx-ingr-foot-copy {
    font-size: clamp(1.35rem, 5vw, 1.65rem);
  }

  /* ── ritual ── */
  .nx-ritual .nx-wrap {
    padding-bottom: 3rem;
  }
  .nx-ritual-card {
    min-height: auto;
    padding: clamp(1.75rem, 6vw, 2.5rem);
    gap: 1.1rem;
  }
  .nx-ritual-card:hover {
    transform: none;
  }
  .nx-ritual-number {
    font-size: clamp(3rem, 12vw, 4rem);
  }
  .nx-ritual-step-title {
    font-size: clamp(2.15rem, 8vw, 2.65rem);
  }
  .nx-ritual-step-body {
    font-size: 0.9375rem;
    line-height: 1.75;
  }

  /* CTA stack */
  .nx-ritual-cta-inner {
    flex-direction: column;
    align-items: flex-start;
    gap: 2rem;
    padding-block: clamp(3rem, 11vw, 4.5rem);
  }
  .nx-ritual-cta-title {
    font-size: clamp(2.5rem, 10vw, 3.25rem);
  }
  .nx-ritual-cta-side {
    max-width: none;
    gap: 1.25rem;
  }
  .nx-ritual-cta-copy {
    font-size: 0.9375rem;
    line-height: 1.72;
  }
  .nx-ritual-cta-btn {
    font-size: 0.5625rem;
    letter-spacing: 0.22em;
    padding: 0.9rem 1.25rem;
    min-height: 48px;
    height: auto;
    white-space: normal;
    text-align: left;
    line-height: 1.4;
    width: auto;
  }
}
`;

/* Note: <style>{sharedStyles + atelierStyles + mobileStyles}</style> above
   appends mobileStyles at the end of each section's style block so the media
   query overrides the base rules. */
