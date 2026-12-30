// app/page.tsx

import { CartProvider } from "./cart-context";
import CartDrawer from "./CartDrawer";
import PerfumeCursor from "./PerfumeCursor";
import NyxiaHeader from "./NyxiaHeader";
import NyxiaFooter from "./NyxiaFooter";
import Hero from "./Hero";
import { NyxiaAtelier, NyxiaIngredients, NyxiaRitual } from "./NyxiaAtelier";
import NyxiaChronographVault from "./NyxiaChronographVault";
import NyxiaLookbook from "./NyxiaLookBook";
import NyxiaHero from "./ProductHero";
import NyxiaProductView from "./ProductView";

export default function Home() {
  return (
    <CartProvider>
      <PerfumeCursor />
      <NyxiaHeader />

      <div id="hero" className="scroll-mt-24">
        <NyxiaHero />
      </div>
      <Hero />
      <div id="product-view" className="scroll-mt-24">
        <NyxiaProductView />
      </div>
      <NyxiaAtelier />
      <div id="ingredients" className="scroll-mt-24">
        <NyxiaIngredients />
      </div>
      <NyxiaChronographVault />
      <NyxiaRitual />

      <NyxiaFooter />

      <CartDrawer />
      {/* <TestPage /> */}
      {/* <NyxiaLookbook /> */}
    </CartProvider>
  );
}
// .section {
//   position: relative;
//   isolation: isolate;
//   overflow: hidden;
//   background: var(--nx-cream);
//   color: var(--nx-wine);
//   font-family:
//     var(--font-body),
//     ui-sans-serif,
//     system-ui,
//     -apple-system,
//     "Segoe UI",
//     sans-serif;
//   font-weight: 300;
//   -webkit-font-smoothing: antialiased;
//   padding: clamp(2.5rem, 5vw, 5rem) var(--nx-pad) 0;
// }

// .bg {
//   position: absolute;
//   inset: 0;
//   z-index: 0;
//   pointer-events: none;
//   background:
//     radial-gradient(
//       120% 70% at 82% -6%,
//       rgba(204, 183, 152, 0.42) 0%,
//       rgba(204, 183, 152, 0) 58%
//     ),
//     radial-gradient(
//       90% 60% at 10% 108%,
//       rgba(72, 30, 32, 0.12) 0%,
//       rgba(72, 30, 32, 0) 62%
//     ),
//     linear-gradient(180deg, #efe9df 0%, #e9e1d6 44%, #e3d9cb 100%);
// }
// .grain {
//   position: absolute;
//   inset: 0;
//   z-index: 3;
//   pointer-events: none;
//   opacity: 0.14;
//   mix-blend-mode: multiply;
//   background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E");
// }

// .wrap {
//   position: relative;
//   z-index: 2;
//   max-width: 1440px;
//   margin-inline: auto;
// }

// /* meta rail */
// .top {
//   display: flex;
//   align-items: center;
//   gap: clamp(0.6rem, 1.5vw, 1.25rem);
//   padding-bottom: 1rem;
//   border-bottom: 1px solid var(--nx-hair);
//   font-size: 0.625rem;
//   letter-spacing: 0.3em;
//   text-transform: uppercase;
//   color: rgba(72, 30, 32, 0.58);
//   white-space: nowrap;
// }
// .rule {
//   flex: 1 1 auto;
//   height: 1px;
//   background: var(--nx-hair);
// }
// .topEnd {
//   display: inline-flex;
//   align-items: center;
//   gap: 0.55rem;
// }
// .topDot {
//   width: 5px;
//   height: 5px;
//   border-radius: 999px;
//   background: var(--nx-wine);
//   opacity: 0.5;
// }
// @media (max-width: 640px) {
//   .top > span:nth-child(3),
//   .top > span:nth-child(4) {
//     display: none;
//   }
//   .top {
//     justify-content: space-between;
//   }
// }

// /* title block */
// .titleBlock {
//   display: grid;
//   grid-template-columns: 1fr;
//   gap: clamp(1.25rem, 3vw, 3rem);
//   align-items: end;
//   padding: clamp(2.25rem, 5.5vw, 5rem) 0 clamp(2rem, 4vw, 3.5rem);
// }
// @media (min-width: 900px) {
//   .titleBlock {
//     grid-template-columns: minmax(0, 1.3fr) minmax(0, 0.7fr);
//   }
// }

// .titleWrap {
//   position: relative;
//   display: flex;
//   flex-direction: column;
// }
// .titleThe {
//   font-family: var(--font-script), cursive;
//   font-size: clamp(2.25rem, 5vw, 4rem);
//   line-height: 0.8;
//   color: rgba(72, 30, 32, 0.62);
//   margin-left: 0.08em;
//   margin-bottom: -0.06em;
// }
// .titleMain {
//   margin: 0;
//   font-family: var(--font-script), cursive;
//   font-weight: 400;
//   font-size: clamp(5rem, 14vw, 13rem);
//   line-height: 0.82;
//   letter-spacing: 0.005em;
//   color: var(--nx-wine);
// }
// .titleIndex {
//   position: absolute;
//   right: 0;
//   top: 0.4rem;
//   font-size: 0.625rem;
//   letter-spacing: 0.34em;
//   color: rgba(72, 30, 32, 0.42);
// }
// @media (max-width: 899px) {
//   .titleIndex {
//     display: none;
//   }
// }

// .titleSide {
//   display: flex;
//   flex-direction: column;
//   gap: 1.5rem;
//   padding-bottom: clamp(0rem, 1vw, 0.75rem);
// }
// .lede {
//   margin: 0;
//   max-width: 36ch;
//   font-size: clamp(0.9rem, 1vw, 1.02rem);
//   line-height: 1.78;
//   color: rgba(72, 30, 32, 0.7);
// }
// .cue {
//   display: inline-flex;
//   align-items: center;
//   gap: 0.55rem;
//   font-size: 0.625rem;
//   letter-spacing: 0.3em;
//   text-transform: uppercase;
//   color: rgba(72, 30, 32, 0.5);
// }

// /* feature */
// .feature {
//   display: grid;
//   grid-template-columns: 1fr;
//   gap: clamp(1.75rem, 4vw, 4.5rem);
//   align-items: center;
//   padding-top: clamp(1rem, 3vw, 2.5rem);
// }
// @media (min-width: 900px) {
//   .feature {
//     grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
//   }
// }
// .featureMedia {
//   position: relative;
// }

// .frame {
//   position: relative;
//   padding: clamp(10px, 1.1vw, 18px);
//   background: var(--nx-cream-hi);
//   border: 1px solid var(--nx-hair);
//   box-shadow: 0 40px 80px -52px rgba(49, 24, 30, 0.55);
//   transition: border-color 0.6s ease;
// }
// .frame:hover {
//   border-color: rgba(72, 30, 32, 0.32);
// }

// .frameInner {
//   position: relative;
//   overflow: hidden;
//   background: var(--nx-sand);
// }
// .ratio45 {
//   aspect-ratio: 4 / 5;
// }
// .ratio34 {
//   aspect-ratio: 3 / 4;
// }

// .img {
//   position: absolute;
//   inset: 0;
//   will-change: transform;
// }
// .imgEl {
//   object-fit: cover;
//   object-position: center;
//   filter: saturate(0.88) contrast(1.04);
//   transition:
//     transform 1.6s cubic-bezier(0.16, 1, 0.3, 1),
//     filter 0.9s ease;
// }
// .frame:hover .imgEl {
//   transform: scale(1.05);
//   filter: saturate(1.02) contrast(1.08);
// }

// /* museum placard */
// .placard {
//   position: absolute;
//   left: clamp(12px, 1.6vw, 26px);
//   bottom: clamp(12px, 1.6vw, 26px);
//   display: flex;
//   flex-direction: column;
//   min-width: 11.5rem;
//   padding: 0.9rem 1.35rem 0.95rem;
//   background: rgba(242, 236, 227, 0.9);
//   border: 1px solid var(--nx-hair);
//   backdrop-filter: blur(12px) saturate(1.1);
//   -webkit-backdrop-filter: blur(12px) saturate(1.1);
// }
// .placardNo {
//   font-size: 0.5625rem;
//   letter-spacing: 0.32em;
//   text-transform: uppercase;
//   color: rgba(72, 30, 32, 0.55);
// }
// .placardName {
//   font-family: var(--font-script), cursive;
//   font-size: clamp(1.9rem, 3vw, 2.75rem);
//   line-height: 1;
//   margin: 0.18rem 0 0.1rem;
// }
// .placardMeta {
//   font-size: 0.625rem;
//   letter-spacing: 0.22em;
//   text-transform: uppercase;
//   color: rgba(72, 30, 32, 0.55);
// }

// /* feature copy */
// .featureCopy {
//   display: flex;
//   flex-direction: column;
//   gap: 1.05rem;
// }
// .kicker {
//   font-size: 0.625rem;
//   letter-spacing: 0.32em;
//   text-transform: uppercase;
//   color: rgba(72, 30, 32, 0.55);
// }
// .kickerLight {
//   color: rgba(233, 225, 214, 0.55);
// }

// .featureName {
//   margin: 0;
//   font-family: var(--font-script), cursive;
//   font-weight: 400;
//   font-size: clamp(3rem, 5.5vw, 5.25rem);
//   line-height: 0.92;
// }
// .hair {
//   height: 1px;
//   width: 100%;
//   background: var(--nx-hair);
// }
// .label {
//   font-size: 0.5625rem;
//   letter-spacing: 0.32em;
//   text-transform: uppercase;
//   color: rgba(72, 30, 32, 0.45);
// }

// .notes {
//   list-style: none;
//   margin: 0;
//   padding: 0;
//   display: flex;
//   flex-direction: column;
//   gap: 0.55rem;
// }
// .notes li {
//   display: flex;
//   align-items: center;
//   gap: 0.8rem;
//   font-size: 0.75rem;
//   letter-spacing: 0.2em;
//   text-transform: uppercase;
//   color: rgba(72, 30, 32, 0.72);
// }
// .dot {
//   flex: none;
//   width: 4px;
//   height: 4px;
//   border-radius: 999px;
//   background: var(--nx-wine);
//   opacity: 0.45;
// }

// .blurb {
//   margin: 0.35rem 0 0;
//   max-width: 42ch;
//   font-size: 0.9375rem;
//   line-height: 1.8;
//   color: rgba(72, 30, 32, 0.68);
// }

// .link {
//   display: inline-flex;
//   align-items: center;
//   gap: 0.5rem;
//   width: fit-content;
//   margin-top: 0.4rem;
//   padding-bottom: 0.4rem;
//   border-bottom: 1px solid rgba(72, 30, 32, 0.3);
//   font-size: 0.625rem;
//   letter-spacing: 0.28em;
//   text-transform: uppercase;
//   color: var(--nx-wine);
//   text-decoration: none;
//   transition:
//     gap 0.45s cubic-bezier(0.16, 1, 0.3, 1),
//     border-color 0.45s ease;
// }
// .link:hover {
//   gap: 0.95rem;
//   border-color: var(--nx-wine);
// }

// /* the wall */
// .wall {
//   padding-top: clamp(4rem, 8vw, 7.5rem);
// }

// .wallHead {
//   display: flex;
//   align-items: flex-end;
//   justify-content: space-between;
//   flex-wrap: wrap;
//   gap: 1.5rem;
//   padding-bottom: 1.25rem;
//   border-bottom: 1px solid var(--nx-hair);
// }
// .wallHead > div {
//   display: flex;
//   flex-direction: column;
//   gap: 0.5rem;
// }
// .wallTitle {
//   margin: 0;
//   font-family: var(--font-script), cursive;
//   font-weight: 400;
//   font-size: clamp(2.5rem, 4.5vw, 4rem);
//   line-height: 0.95;
// }
// .count {
//   font-size: 0.625rem;
//   letter-spacing: 0.3em;
//   text-transform: uppercase;
//   color: rgba(72, 30, 32, 0.5);
//   padding-bottom: 0.35rem;
// }

// .grid {
//   display: grid;
//   grid-template-columns: 1fr;
//   gap: clamp(2.5rem, 5vw, 4rem);
//   padding-top: clamp(2.25rem, 4.5vw, 4rem);
// }
// @media (min-width: 860px) {
//   .grid {
//     grid-template-columns: repeat(3, minmax(0, 1fr));
//     gap: clamp(1.5rem, 3vw, 3.5rem);
//   }
//   .cell {
//     margin-top: var(--offset, 0px);
//   }
// }

// .plateBadge {
//   position: absolute;
//   top: clamp(10px, 1.2vw, 20px);
//   right: clamp(10px, 1.2vw, 20px);
//   padding: 0.3rem 0.55rem;
//   background: rgba(242, 236, 227, 0.92);
//   border: 1px solid var(--nx-hair);
//   font-size: 0.5625rem;
//   letter-spacing: 0.28em;
//   text-transform: uppercase;
//   color: rgba(72, 30, 32, 0.6);
// }

// .caption {
//   display: flex;
//   align-items: flex-start;
//   justify-content: space-between;
//   gap: 1rem;
//   padding-top: 1.15rem;
// }
// .name {
//   margin: 0;
//   font-family: var(--font-script), cursive;
//   font-weight: 400;
//   font-size: clamp(1.8rem, 2.4vw, 2.4rem);
//   line-height: 1.02;
// }
// .family {
//   margin: 0.2rem 0 0;
//   font-size: 0.625rem;
//   letter-spacing: 0.28em;
//   text-transform: uppercase;
//   color: rgba(72, 30, 32, 0.5);
// }
// .price {
//   padding-top: 0.5rem;
//   font-size: 0.6875rem;
//   letter-spacing: 0.22em;
//   color: rgba(72, 30, 32, 0.65);
//   white-space: nowrap;
// }

// /* ticker */
// .ticker {
//   margin: clamp(4rem, 8vw, 7.5rem) calc(-1 * var(--nx-pad)) 0;
//   padding: clamp(1.1rem, 2vw, 1.6rem) 0;
//   border-top: 1px solid var(--nx-hair);
//   border-bottom: 1px solid var(--nx-hair);
//   background: rgba(204, 183, 152, 0.28);
//   overflow: hidden;
// }
// .tickerTrack {
//   display: flex;
//   align-items: center;
//   gap: clamp(2.25rem, 4.5vw, 4rem);
//   width: max-content;
//   animation: tickerScroll 46s linear infinite;
//   will-change: transform;
// }
// .tickerItem {
//   display: inline-flex;
//   align-items: center;
//   gap: clamp(2.25rem, 4.5vw, 4rem);
//   font-size: 0.6875rem;
//   letter-spacing: 0.34em;
//   text-transform: uppercase;
//   color: rgba(72, 30, 32, 0.72);
//   white-space: nowrap;
// }
// .star {
//   font-size: 0.7em;
//   opacity: 0.4;
// }
// @keyframes tickerScroll {
//   from {
//     transform: translateX(0);
//   }
//   to {
//     transform: translateX(-50%);
//   }
// }
// @media (prefers-reduced-motion: reduce) {
//   .tickerTrack {
//     animation: none;
//   }
// }

// /* closing band */
// .cta {
//   margin: clamp(4rem, 8vw, 7.5rem) calc(-1 * var(--nx-pad)) 0;
//   background: var(--nx-deep);
//   color: var(--nx-cream);
// }
// .ctaInner {
//   max-width: 1440px;
//   margin-inline: auto;
//   padding: clamp(3rem, 7vw, 6rem) var(--nx-pad);
//   display: flex;
//   flex-wrap: wrap;
//   align-items: flex-end;
//   justify-content: space-between;
//   gap: 2rem;
// }
// .ctaTitle {
//   margin: 0.5rem 0 0;
//   font-family: var(--font-script), cursive;
//   font-weight: 400;
//   font-size: clamp(2.75rem, 6vw, 5.5rem);
//   line-height: 0.92;
//   color: var(--nx-cream);
// }
// .ctaBtn {
//   display: inline-flex;
//   align-items: center;
//   gap: 0.7rem;
//   padding: 1rem 1.75rem;
//   border: 1px solid rgba(233, 225, 214, 0.35);
//   font-size: 0.625rem;
//   letter-spacing: 0.28em;
//   text-transform: uppercase;
//   color: var(--nx-cream);
//   text-decoration: none;
//   transition:
//     background 0.5s ease,
//     color 0.5s ease,
//     border-color 0.5s ease,
//     gap 0.5s ease;
// }
// .ctaBtn:hover {
//   gap: 1.1rem;
//   background: var(--nx-cream);
//   border-color: var(--nx-cream);
//   color: var(--nx-deep);
// }
