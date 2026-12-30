"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Archivo, DM_Sans } from "next/font/google";

/* ─────────────────────────── Fonts ─────────────────────────── */

const archivo = Archivo({
  subsets: ["latin"],
  style: ["italic"],
  weight: "variable",
  axes: ["wdth"], // 62–125 width axis, matches the original
  variable: "--font-archivo",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["500", "700", "800"],
  variable: "--font-dm-sans",
  display: "swap",
});

/* ─────────────────────────── Data ─────────────────────────── */

type Box = [number, number, number, number];

const CROPS = {
  splash: [0, 0, 1818, 1130] as Box,
  tin: [0, 1138, 963, 1188] as Box,
  mint0: [971, 1138, 253, 268] as Box,
  mint1: [1232, 1138, 264, 210] as Box,
  mint2: [1504, 1138, 263, 515] as Box,
  mint3: [971, 1661, 252, 272] as Box,
  mint4: [1231, 1661, 261, 261] as Box,
  mint5: [1500, 1661, 259, 223] as Box,
  mint6: [971, 1941, 251, 209] as Box,
  mint7: [1230, 1941, 256, 207] as Box,
  mint8: [1494, 1941, 167, 211] as Box,
  mint9: [971, 2160, 235, 195] as Box,
  fruit: [971, 2363, 672, 750] as Box,
  logo: [0, 3121, 561, 150] as Box,
  seed0: [569, 3121, 92, 85] as Box,
  seed1: [669, 3121, 124, 73] as Box,
  seed2: [801, 3121, 54, 47] as Box,
  seed3: [863, 3121, 87, 93] as Box,
  seed4: [958, 3121, 103, 91] as Box,
  sel0: [1069, 3121, 219, 196] as Box,
  sel1: [1296, 3121, 219, 197] as Box,
  sel2: [1523, 3121, 219, 198] as Box,
  sel3: [0, 3327, 219, 200] as Box,
  sel4: [227, 3327, 219, 201] as Box,
} as const;

const MINT_POS: Box[] = [
  [778.7, 434, 84.3, 89.3],
  [581, 578, 88, 70],
  [697, 458.7, 87.7, 171.7],
  [521.7, 492, 84, 90.7],
  [601.3, 356.7, 87, 87],
  [476.3, 370, 86.3, 74.3],
  [519, 252.7, 83.7, 69.7],
  [337.3, 394.3, 85.3, 69],
  [353, 317.7, 55.7, 70.3],
  [180, 251, 78.3, 65],
];

const SEED_POS: Box[] = [
  [598, 184.7, 30.7, 28.3],
  [845.3, 307.3, 41.3, 24.3],
  [267, 432, 18, 15.7],
  [289, 438.7, 29, 31],
  [432, 505.7, 34.3, 30.3],
];

const SPLASH_BOX: Box = [0, 117, 909, 565];
const TIN_BOX: Box = [671, 356, 321, 396];
const LID_BOX: Box = [797, 381, 466, 466];
const STICKER_BOX: Box = [1044, 315, 105, 104];
const TIN_MOUTH: [number, number] = [800, 500];

interface FlavourDef {
  id: string;
  headline: [string, string];
  c1: string;
  c2: string;
  sticker: [string, string];
  desc: string;
  sheet: string;
  lid: string;
  fruit: string | null;
  fruitBox: Box;
  headlineColor: string;
}

const FLAVOURS: FlavourDef[] = [
  {
    id: "watermelon",
    headline: ["WATER", "MELON"],
    c1: "#ffcdc9",
    c2: "#f0847c",
    sticker: ["ZERO", "SUGAR"],
    desc: "Juicy watermelon, a cool mint finish and absolutely no sugar. 50 mints in a pocket tin.",
    sheet:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd2ol7oe51mr4n9.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2F7a34f458-876c-4863-94cc-d36c060442f5.png&w=1818&q=90",
    lid: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261213_094127_b4cc5119-c6f1-49e2-b482-68c2d89dfd44.png&w=1000&q=90",
    fruit: null,
    fruitBox: [617, 102, 224, 250],
    headlineColor: "#fff5ea",
  },
  {
    id: "lemon",
    headline: ["SOUR", "LEMON"],
    c1: "#ffe680",
    c2: "#ffc21f",
    sticker: ["EXTRA", "ZING"],
    desc: "Sharp Sicilian lemon with an icy mint snap and absolutely no sugar. 50 mints in a pocket tin.",
    sheet:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd2ol7oe51mr4n9.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2F6aaedd1c-2375-4f7b-a427-f1d24107dbd8.png&w=1818&q=90",
    lid: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261213_094128_c4e528b0-0349-4541-957a-956b02d0d4bd.png&w=1000&q=90",
    fruit:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261213_094126_e915152a-dc9e-4c6c-9a0b-0216eb1ec3f7.png&w=900&q=90",
    fruitBox: [610, 96, 240, 240],
    headlineColor: "#fff9ee",
  },
  {
    id: "mint",
    headline: ["COOL", "MINT"],
    c1: "#d3f7e3",
    c2: "#5fcf9c",
    sticker: ["ICE", "COLD"],
    desc: "Garden mint, a blast of menthol and absolutely no sugar. 50 mints in a pocket tin.",
    sheet:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd2ol7oe51mr4n9.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2F3e570240-8bdf-4c25-aa9d-319d2de39b45.png&w=1818&q=90",
    lid: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261213_094129_741f134b-ca51-4251-afbc-1acb354dc0d2.png&w=1000&q=90",
    fruit:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261213_094128_c4b242c8-5da4-437f-a297-96c07f7e0b03.png&w=900&q=90",
    fruitBox: [606, 86, 250, 250],
    headlineColor: "#fff5ea",
  },
  {
    id: "blueberry",
    headline: ["BLUE", "BERRY"],
    c1: "#dcdeff",
    c2: "#8c92ee",
    sticker: ["NEW", "DROP"],
    desc: "Ripe blueberry, a soft mint finish and absolutely no sugar. 50 mints in a pocket tin.",
    sheet:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd2ol7oe51mr4n9.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2F1a3769d1-1294-4b73-9b03-d65050f39a0c.png&w=1818&q=90",
    lid: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261213_094129_ad0376f9-227d-4c20-98a9-ccb6607b20eb.png&w=1000&q=90",
    fruit:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261213_094127_f4755a31-ea87-44f7-bc99-cc355b82dd9e.png&w=900&q=90",
    fruitBox: [606, 92, 244, 244],
    headlineColor: "#fff5ea",
  },
  {
    id: "orange",
    headline: ["JUICY", "ORANGE"],
    c1: "#ffdcb0",
    c2: "#ff9440",
    sticker: ["VIT", "C+"],
    desc: "Sun-ripe orange, a cool mint finish and absolutely no sugar. 50 mints in a pocket tin.",
    sheet:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd2ol7oe51mr4n9.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fe3fba32c-73de-485a-a7e3-a266e89c767f.png&w=1818&q=90",
    lid: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261213_094128_35d4514d-59c8-4964-bee4-d8adc44cfd6b.png&w=1000&q=90",
    fruit:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261213_094226_629140f2-b329-4c07-9bee-44de323f88c7.png&w=900&q=90",
    fruitBox: [608, 94, 242, 242],
    headlineColor: "#fff5ea",
  },
];

/* ─────────────────────────── Helpers ─────────────────────────── */

const clamp = (v: number, lo: number, hi: number) =>
  Math.min(hi, Math.max(lo, v));

async function loadImage(url: string): Promise<HTMLImageElement> {
  const img = new Image();
  img.src = url;
  await img.decode();
  return img;
}

function cutSprite(sheet: HTMLImageElement, box: Box): HTMLCanvasElement {
  const [x, y, w, h] = box;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d")!;
  ctx.drawImage(sheet, x, y, w, h, 0, 0, w, h);
  c.style.cssText = "width:100%;height:100%;display:block";
  return c;
}

function imgEl(src: string): HTMLImageElement {
  const img = new Image();
  img.src = src;
  img.style.cssText = "width:100%;height:100%;display:block;object-fit:contain";
  img.draggable = false;
  return img;
}

function starPolygon(points = 32, rOuter = 51, rInner = 43): string {
  const pts: string[] = [];
  for (let i = 0; i < points; i++) {
    const a = (i / points) * Math.PI * 2 - Math.PI / 2;
    const r = i % 2 === 0 ? rOuter : rInner;
    pts.push(`${(Math.cos(a) * r).toFixed(2)},${(Math.sin(a) * r).toFixed(2)}`);
  }
  return pts.join(" ");
}

function star8(): string {
  const pts: string[] = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2 - Math.PI / 2;
    const r = i % 2 === 0 ? 9 : 4;
    pts.push(
      `${(10 + Math.cos(a) * r).toFixed(2)},${(10 + Math.sin(a) * r).toFixed(2)}`,
    );
  }
  return pts.join(" ");
}

/* ─────────────────────────── Component ─────────────────────────── */

export default function CluleyHero() {
  const [quantity, setQuantity] = useState(1);
  const [tinCount, setTinCount] = useState(0);

  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const baseBgRef = useRef<HTMLDivElement>(null);
  const floodBgRef = useRef<HTMLDivElement>(null);
  const artRef = useRef<HTMLDivElement>(null);
  const logoSlotRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const myTinRef = useRef<HTMLButtonElement>(null);
  const tinCountRef = useRef<HTMLSpanElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const descWrapRef = useRef<HTMLDivElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const ingredientsRef = useRef<HTMLAnchorElement>(null);
  const qtyNumRef = useRef<HTMLSpanElement>(null);
  const minusRef = useRef<HTMLButtonElement>(null);
  const plusRef = useRef<HTMLButtonElement>(null);
  const addBtnRef = useRef<HTMLButtonElement>(null);
  const priceRef = useRef<HTMLSpanElement>(null);
  const selRef = useRef<HTMLDivElement>(null);
  const upArrowRef = useRef<HTMLButtonElement>(null);
  const downArrowRef = useRef<HTMLButtonElement>(null);

  // Mutable state (avoids re-renders during animation)
  const S = useRef({
    flavour: 0,
    changing: false,
    mx: 0,
    my: 0,
    tmx: 0,
    tmy: 0,
    W: 0,
    H: 0,
    stageScale: 1,
    stageX: 0,
    stageY: 0,
    Ws: 0,
    Hs: 0,
    Dw: 0,
    artS: 1,
    artX: 0,
    artY: 0,
    isPhone: false,
    sb: 0,
    ready: false,
    sheets: [] as HTMLImageElement[],
    lids: [] as HTMLImageElement[],
    fruits: [] as (HTMLImageElement | null)[],
    // DOM refs filled during build
    splashSlot: null as HTMLDivElement | null,
    tinSlot: null as HTMLDivElement | null,
    lidSlot: null as HTMLDivElement | null,
    fruitSlot: null as HTMLDivElement | null,
    mintSlots: [] as HTMLDivElement[],
    seedSlots: [] as HTMLDivElement[],
    headlineEl: null as HTMLHeadingElement | null,
    stickerEl: null as SVGSVGElement | null,
    stickerTextA: null as SVGTextElement | null,
    stickerTextB: null as SVGTextElement | null,
    seedsPx: null as HTMLDivElement | null,
    pxEls: [] as { el: HTMLElement; depth: number }[],
    floatEls: [] as {
      el: HTMLElement;
      amp: number;
      rot: number;
      phase: number;
      speed: number;
    }[],
    selButtons: [] as HTMLButtonElement[],
    currentMints: [] as HTMLCanvasElement[],
    rafId: 0,
    wheelAccum: 0,
    wheelTimer: 0,
  });

  /* ── Quantity / price ── */
  useEffect(() => {
    if (qtyNumRef.current) qtyNumRef.current.textContent = String(quantity);
    if (priceRef.current)
      priceRef.current.textContent = `£${(quantity * 2.9).toFixed(2)}`;
  }, [quantity]);

  /* ── Tin counter ── */
  useEffect(() => {
    if (tinCountRef.current) tinCountRef.current.textContent = String(tinCount);
  }, [tinCount]);

  /* ── Main effect ── */
  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    const art = artRef.current;
    if (!root || !stage || !art) return;

    const st = S.current;
    let cancelled = false;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    /* ─── Layout ─── */
    const measureSafeArea = (): number => {
      const probe = document.createElement("div");
      probe.style.cssText =
        "position:fixed;left:0;bottom:0;width:0;height:env(safe-area-inset-bottom);visibility:hidden;pointer-events:none";
      document.body.appendChild(probe);
      const h = probe.offsetHeight;
      probe.remove();
      return h;
    };

    const layout = () => {
      const W = window.innerWidth;
      const H = window.innerHeight;
      st.W = W;
      st.H = H;
      const isPhone = W / H < 0.8 || W < 560;
      st.isPhone = isPhone;
      document.documentElement.classList.toggle("m", isPhone);

      if (!isPhone) {
        const Wd = Math.max(900, (752 * W) / H);
        const scale = Math.min(H / 752, W / Wd);
        const Ws = Math.min(W / scale, 1560);
        const Hs = H / scale;
        st.stageScale = scale;
        st.stageX = (W - Ws * scale) / 2;
        st.stageY = 0;
        st.Ws = Ws;
        st.Hs = Hs;
        st.artS = Math.min(1, (Ws - 527) / 592);
        st.artX = Ws - 81 - 1263 * st.artS;
        st.artY = Hs - 752 * st.artS;
        stage.style.width = `${Ws}px`;
        stage.style.height = `${Hs}px`;
        stage.style.transform = `translate(${st.stageX}px, ${st.stageY}px) scale(${scale})`;
        if (navRef.current)
          navRef.current.style.display = Ws < 1130 ? "none" : "";
      } else {
        const Dw = Math.max(430, (760 * W) / H);
        const scale = W / Dw;
        const sbCss = measureSafeArea();
        const sb = sbCss / scale;
        st.sb = sb;
        st.Dw = Dw;
        st.stageScale = scale;
        st.stageX = 0;
        st.stageY = 0;
        st.Ws = Dw;
        st.Hs = H / scale;
        const bottom = st.Hs - 212 - sb;
        st.artS = clamp((bottom - 395) / 466, 0.44, 0.62);
        st.artX = Dw + 6 - 1263 * st.artS;
        st.artY = bottom - 847 * st.artS;
        stage.style.width = `${Dw}px`;
        stage.style.height = `${st.Hs}px`;
        stage.style.transform = `scale(${scale})`;
        stage.style.setProperty("--sb", `${sb}px`);
        if (navRef.current) navRef.current.style.display = "none";
      }

      art.style.transform = `translate(${st.artX}px, ${st.artY}px) scale(${st.artS})`;

      // Headline position: stage 60,158 / font 166 regardless of art scale
      if (st.headlineEl) {
        const hl = st.headlineEl;
        const baseLeft = st.isPhone ? 26 : 60;
        const baseTop = st.isPhone ? 166 : 158;
        hl.style.left = `${(baseLeft - st.artX) / st.artS}px`;
        hl.style.top = `${(baseTop - st.artY) / st.artS}px`;
        if (st.isPhone) {
          // Fit font size per flavour
          hl.style.fontSize = "100px";
          const widest = Math.max(
            ...Array.from(hl.querySelectorAll<HTMLElement>(".hl-line")).map(
              (l) => l.scrollWidth,
            ),
          );
          const size = Math.min(
            122,
            (100 * (st.Dw - 60)) / Math.max(widest, 1),
          );
          hl.style.fontSize = `${size / st.artS}px`;
        } else {
          hl.style.fontSize = `${166 / st.artS}px`;
        }
      }
    };

    /* ─── Build art layer ─── */
    const buildArt = () => {
      art.innerHTML = "";
      st.pxEls = [];
      st.floatEls = [];

      const mkPx = (depth: number) => {
        const d = document.createElement("div");
        d.style.cssText =
          "position:absolute;left:0;top:0;transform-origin:0 0;";
        st.pxEls.push({ el: d, depth });
        return d;
      };

      const mkFloat = (
        amp: number,
        rot: number,
        phase: number,
        speed: number,
      ) => {
        const d = document.createElement("div");
        d.style.cssText =
          "position:absolute;left:0;top:0;width:100%;height:100%;transform-origin:50% 50%;";
        st.floatEls.push({ el: d, amp, rot, phase, speed });
        return d;
      };

      const mkSlot = (box: Box): HTMLDivElement => {
        const d = document.createElement("div");
        d.style.cssText = `position:absolute;left:${box[0]}px;top:${box[1]}px;width:${box[2]}px;height:${box[3]}px;`;
        return d;
      };

      // 1. Fruit
      {
        const px = mkPx(18);
        const fl = mkFloat(8, 3.5, 1.2, 0.55);
        const slot = mkSlot(FLAVOURS[0].fruitBox);
        fl.appendChild(slot);
        px.appendChild(fl);
        art.appendChild(px);
        st.fruitSlot = slot;
      }

      // 2. Splash
      {
        const px = mkPx(6);
        const fl = mkFloat(2.5, 0.5, 2, 0.45);
        const slot = mkSlot(SPLASH_BOX);
        fl.appendChild(slot);
        px.appendChild(fl);
        art.appendChild(px);
        st.splashSlot = slot;
      }

      // 3. Seeds (share one parallax wrapper; each seed floats independently)
      {
        const px = mkPx(12);
        st.seedSlots = [];
        SEED_POS.forEach((box, i) => {
          const fl = mkFloat(7, 14, i * 2.3, 1.1);
          const slot = mkSlot(box);
          fl.appendChild(slot);
          px.appendChild(fl);
          st.seedSlots.push(slot);
        });
        art.appendChild(px);
        st.seedsPx = px;
      }

      // 4. Headline
      {
        const px = mkPx(-5);
        const h1 = document.createElement("h1");
        h1.className = "hl";
        h1.style.cssText =
          'position:absolute;margin:0;padding:0;font-family:var(--font-archivo),"Arial Black",sans-serif;' +
          'font-style:italic;font-weight:900;font-variation-settings:"wdth" 74;line-height:.88;' +
          "letter-spacing:-.02em;text-transform:uppercase;white-space:nowrap;" +
          "transform-origin:0 0;transform:rotate(-9.5deg);color:#fff5ea;";
        px.appendChild(h1);
        art.appendChild(px);
        st.headlineEl = h1;
      }

      // 5. Mints
      {
        st.mintSlots = [];
        MINT_POS.forEach((box, i) => {
          const px = mkPx(10 + i * 2.6);
          const fl = mkFloat(
            5 + (i % 3) * 2.5,
            5,
            i * 1.7,
            0.7 + (i % 4) * 0.13,
          );
          const slot = mkSlot(box);
          fl.appendChild(slot);
          px.appendChild(fl);
          art.appendChild(px);
          st.mintSlots.push(slot);
        });
      }

      // 6. Tin
      {
        const px = mkPx(9);
        const slot = mkSlot(TIN_BOX);
        px.appendChild(slot);
        art.appendChild(px);
        st.tinSlot = slot;
      }

      // 7. Lid
      {
        const px = mkPx(14);
        const slot = mkSlot(LID_BOX);
        px.appendChild(slot);
        art.appendChild(px);
        st.lidSlot = slot;
      }

      // 8. Sticker
      {
        const px = mkPx(22);
        const fl = mkFloat(3, 5, 0.4, 0.8);
        const svgNS = "http://www.w3.org/2000/svg";
        const svg = document.createElementNS(svgNS, "svg");
        svg.setAttribute("viewBox", "-52 -52 104 104");
        svg.setAttribute("class", "sticker-svg");
        svg.style.cssText = `position:absolute;left:${STICKER_BOX[0]}px;top:${STICKER_BOX[1]}px;width:${STICKER_BOX[2]}px;height:${STICKER_BOX[3]}px;overflow:visible;`;
        const poly = document.createElementNS(svgNS, "polygon");
        poly.setAttribute("points", starPolygon());
        poly.setAttribute("fill", "#3a0b10");
        svg.appendChild(poly);
        const g = document.createElementNS(svgNS, "g");
        g.setAttribute("transform", "rotate(-6)");
        const mkText = (y: number) => {
          const t = document.createElementNS(svgNS, "text");
          t.setAttribute("x", "0");
          t.setAttribute("y", String(y));
          t.setAttribute("text-anchor", "middle");
          t.setAttribute(
            "font-family",
            'var(--font-archivo), "Arial Black", sans-serif',
          );
          t.setAttribute("font-style", "italic");
          t.setAttribute("font-weight", "900");
          t.setAttribute("font-size", "22");
          t.setAttribute("fill", "#fff5ea");
          t.style.fontVariationSettings = '"wdth" 100';
          return t;
        };
        const tA = mkText(-2);
        const tB = mkText(18);
        g.appendChild(tA);
        g.appendChild(tB);
        svg.appendChild(g);
        fl.appendChild(svg);
        px.appendChild(fl);
        art.appendChild(px);
        st.stickerEl = svg;
        st.stickerTextA = tA;
        st.stickerTextB = tB;
      }
    };

    /* ─── Build headline letters ─── */
    const buildHeadline = (lines: [string, string]) => {
      const h1 = st.headlineEl;
      if (!h1) return;
      h1.innerHTML = "";
      lines.forEach((line, li) => {
        const lineEl = document.createElement("div");
        lineEl.className = "hl-line";
        lineEl.style.cssText =
          "display:block;overflow:hidden;padding:.09em .12em .02em .02em;" +
          "margin:-.09em -.12em -.02em -.02em;" +
          (li === 1 ? "margin-left:.26em;" : "");
        for (const ch of line) {
          const span = document.createElement("span");
          span.className = "hl-ch";
          span.style.cssText = "display:inline-block;";
          span.textContent = ch;
          lineEl.appendChild(span);
        }
        h1.appendChild(lineEl);
      });
    };

    /* ─── Swap art for a flavour ─── */
    const swapArt = (next: number) => {
      const f = FLAVOURS[next];
      const sheet = st.sheets[next];
      const lid = st.lids[next];
      const fruit = st.fruits[next];
      if (!sheet || !lid) return;

      // Splash, tin, mints, fruit, lid
      st.splashSlot!.replaceChildren(cutSprite(sheet, CROPS.splash));
      st.tinSlot!.replaceChildren(cutSprite(sheet, CROPS.tin));
      st.mintSlots.forEach((slot, i) => {
        slot.replaceChildren(
          cutSprite(sheet, CROPS[`mint${i}` as keyof typeof CROPS]),
        );
      });
      st.lidSlot!.replaceChildren(imgEl(f.lid));
      if (fruit) {
        st.fruitSlot!.replaceChildren(fruit);
      } else {
        st.fruitSlot!.replaceChildren(cutSprite(sheet, CROPS.fruit));
      }
      // Seeds (watermelon only)
      if (st.seedsPx) {
        st.seedsPx.style.display = next === 0 ? "" : "none";
      }
      st.seedSlots.forEach((slot, i) => {
        slot.replaceChildren(
          cutSprite(sheet, CROPS[`seed${i}` as keyof typeof CROPS]),
        );
      });

      // Headline
      buildHeadline(f.headline);
      if (st.headlineEl) {
        st.headlineEl.style.color = f.headlineColor;
      }
      // Re-attach letter hover
      attachLetterHover();

      // Sticker
      if (st.stickerTextA) st.stickerTextA.textContent = f.sticker[0];
      if (st.stickerTextB) st.stickerTextB.textContent = f.sticker[1];

      // Description + counter
      if (descRef.current) descRef.current.textContent = f.desc;
      if (counterRef.current)
        counterRef.current.textContent = `0${next + 1} / 05`;

      // Selector active state
      st.selButtons.forEach((b, i) =>
        b.classList.toggle("is-active", i === next),
      );

      // Background (for instant / reduced path)
      const bg = `radial-gradient(120% 120% at 8% 0%, ${f.c1} 0%, ${f.c2} 78%)`;
      if (baseBgRef.current) baseBgRef.current.style.background = bg;
      document.documentElement.style.background = f.c2;

      // Track current mint canvases for "Add to tin"
      st.currentMints = st.mintSlots.map(
        (s) => s.firstElementChild as HTMLCanvasElement,
      );
    };

    /* ─── Letter hover squash ─── */
    const attachLetterHover = () => {
      if (!st.headlineEl) return;
      const letters = st.headlineEl.querySelectorAll<HTMLElement>(".hl-ch");
      letters.forEach((ch) => {
        ch.addEventListener("pointerenter", () => {
          if (st.changing || reduced) return;
          gsap.fromTo(
            ch,
            { scaleY: 0.78, scaleX: 1.12 },
            {
              scaleY: 1,
              scaleX: 1,
              duration: 0.9,
              ease: "elastic.out(1, .35)",
              transformOrigin: "bottom center",
            },
          );
        });
      });
    };

    /* ─── Burst-in timeline ─── */
    const buildBurstIn = (firstLoad: boolean): gsap.core.Timeline => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      const lid = st.lidSlot!.firstElementChild as HTMLElement;
      const splash = st.splashSlot!.firstElementChild as HTMLElement;
      const mints = st.mintSlots.map((s) => s.firstElementChild as HTMLElement);
      const fruit = st.fruitSlot!.firstElementChild as HTMLElement;
      const seeds = st.seedSlots.map((s) => s.firstElementChild as HTMLElement);
      const letters = st.headlineEl!.querySelectorAll<HTMLElement>(".hl-ch");
      const sticker = st.stickerEl!;

      // Lid
      const lidFrom = firstLoad
        ? { x: -118, y: -22, rotation: -40 }
        : { x: -118, y: -22 };
      tl.fromTo(
        lid,
        lidFrom,
        { x: 0, y: 0, rotation: 0, duration: 0.9, ease: "back.out(1.6)" },
        0,
      );

      // Splash
      tl.fromTo(
        splash,
        {
          clipPath: "circle(0% at 97% 88%)",
          scale: 0.86,
          transformOrigin: "97% 88%",
        },
        {
          clipPath: "circle(150% at 97% 88%)",
          scale: 1,
          duration: 1.05,
          ease: "power2.out",
        },
        0.08,
      );

      // Mints
      mints.forEach((m, i) => {
        const [xi, yi, wi, hi] = MINT_POS[i];
        const dx = TIN_MOUTH[0] - (xi + wi / 2);
        const dy = TIN_MOUTH[1] - (yi + hi / 2);
        tl.fromTo(
          m,
          { x: dx, y: dy, scale: 0.25, rotation: -160 - i * 30, opacity: 0 },
          {
            x: 0,
            y: 0,
            scale: 1,
            rotation: 0,
            opacity: 1,
            duration: 0.95 + i * 0.03,
            ease: "back.out(1.25)",
          },
          0.14 + i * 0.045,
        );
      });

      // Fruit
      tl.fromTo(
        fruit,
        { scale: 0, rotation: -70, x: 120, y: 190 },
        {
          scale: 1,
          rotation: 0,
          x: 0,
          y: 0,
          duration: 1,
          ease: "back.out(1.5)",
        },
        0.22,
      );

      // Seeds
      seeds.forEach((s, i) => {
        tl.fromTo(
          s,
          { scale: 0, rotation: -200 },
          { scale: 1, rotation: 0, duration: 0.8, ease: "back.out(2)" },
          0.35 + i * 0.06,
        );
      });

      // Headline letters
      tl.fromTo(
        letters,
        { yPercent: 115, rotation: 9 },
        {
          yPercent: 0,
          rotation: 0,
          duration: 0.8,
          ease: "power4.out",
          stagger: 0.035,
        },
        0.12,
      );

      // Sticker
      tl.fromTo(
        sticker,
        { scale: 0, rotation: -200 },
        { scale: 1, rotation: 0, duration: 0.8, ease: "back.out(2.2)" },
        0.55,
      );

      // Description + counter
      tl.fromTo(
        [descWrapRef.current, counterRef.current],
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.06 },
        0.3,
      );

      return tl;
    };

    /* ─── Pull-back timeline ─── */
    const buildPullBack = (): gsap.core.Timeline => {
      const tl = gsap.timeline({ defaults: { ease: "power3.in" } });
      const mints = st.mintSlots.map((s) => s.firstElementChild as HTMLElement);
      const splash = st.splashSlot!.firstElementChild as HTMLElement;
      const fruit = st.fruitSlot!.firstElementChild as HTMLElement;
      const seeds = st.seedSlots.map((s) => s.firstElementChild as HTMLElement);
      const letters = st.headlineEl!.querySelectorAll<HTMLElement>(".hl-ch");
      const sticker = st.stickerEl!;
      const lid = st.lidSlot!.firstElementChild as HTMLElement;

      mints.forEach((m, i) => {
        const [xi, yi, wi, hi] = MINT_POS[i];
        const dx = TIN_MOUTH[0] - (xi + wi / 2);
        const dy = TIN_MOUTH[1] - (yi + hi / 2);
        tl.to(
          m,
          {
            x: dx,
            y: dy,
            scale: 0.25,
            rotation: 140,
            opacity: 0,
            duration: 0.42,
            ease: "power2.in",
          },
          (9 - i) * 0.022,
        );
      });

      tl.to(seeds, { scale: 0, duration: 0.25, ease: "power2.in" }, 0);

      tl.to(
        splash,
        {
          clipPath: "circle(0% at 97% 88%)",
          scale: 0.9,
          duration: 0.5,
          ease: "power2.in",
        },
        0.05,
      );

      tl.to(
        fruit,
        {
          scale: 0,
          rotation: 60,
          x: 120,
          y: 190,
          duration: 0.42,
          ease: "power2.in",
        },
        0.02,
      );

      tl.to(
        letters,
        {
          yPercent: -115,
          rotation: -6,
          duration: 0.4,
          ease: "power3.in",
          stagger: 0.018,
        },
        0,
      );

      tl.to(
        sticker,
        { scale: 0, rotation: 160, duration: 0.35, ease: "power3.in" },
        0,
      );

      tl.to(
        [descWrapRef.current, counterRef.current],
        { y: -12, opacity: 0, duration: 0.25, ease: "power3.in" },
        0,
      );

      tl.to(
        lid,
        { x: -118, y: -22, duration: 0.42, ease: "power3.inOut" },
        0.16,
      );

      return tl;
    };

    /* ─── Lid centre screen position (shut) ─── */
    const lidCentreScreen = () => {
      const lx = LID_BOX[0] + LID_BOX[2] / 2 - 118;
      const ly = LID_BOX[1] + LID_BOX[3] / 2 - 22;
      const sx = st.stageX + (lx * st.artS + st.artX) * st.stageScale;
      const sy = st.stageY + (ly * st.artS + st.artY) * st.stageScale;
      return { cx: sx, cy: sy };
    };

    /* ─── Flood + lid spin, then burst-in ─── */
    const floodAndSpin = (next: number, onDone: () => void) => {
      const f = FLAVOURS[next];
      const { cx, cy } = lidCentreScreen();
      const corners = [
        [0, 0],
        [st.W, 0],
        [0, st.H],
        [st.W, st.H],
      ];
      const radius =
        Math.max(...corners.map(([x, y]) => Math.hypot(x - cx, y - cy))) + 40;

      const flood = floodBgRef.current!;
      const base = baseBgRef.current!;
      flood.style.background = `radial-gradient(120% 120% at 8% 0%, ${f.c1} 0%, ${f.c2} 78%)`;
      gsap.set(flood, { clipPath: `circle(0px at ${cx}px ${cy}px)` });
      gsap.to(flood, {
        clipPath: `circle(${radius}px at ${cx}px ${cy}px)`,
        duration: 0.85,
        ease: "power2.inOut",
        onComplete: () => {
          base.style.background = `radial-gradient(120% 120% at 8% 0%, ${f.c1} 0%, ${f.c2} 78%)`;
          document.documentElement.style.background = f.c2;
          gsap.set(flood, { clipPath: `circle(0px at ${cx}px ${cy}px)` });
        },
      });

      const lid = st.lidSlot!.firstElementChild as HTMLElement;
      const spin = gsap.timeline({ onComplete: onDone });
      spin.to(
        lid,
        { rotation: 180, scale: 0.94, duration: 0.28, ease: "power2.in" },
        0,
      );
      spin.call(() => swapArt(next), [], 0.28);
      spin.to(
        lid,
        { rotation: 360, scale: 1, duration: 0.34, ease: "power2.out" },
        0.28,
      );
      spin.set(lid, { rotation: 0 }, 0.62);
    };

    /* ─── Change flavour ─── */
    const changeFlavour = (next: number) => {
      if (st.changing || next === st.flavour || !st.ready) return;
      st.changing = true;
      st.flavour = next;

      if (reduced) {
        swapArt(next);
        st.changing = false;
        return;
      }

      const pull = buildPullBack();
      pull.eventCallback("onComplete", () => {
        floodAndSpin(next, () => {
          const burst = buildBurstIn(false);
          burst.eventCallback("onComplete", () => {
            st.changing = false;
          });
        });
      });
    };

    const goNext = () => changeFlavour((st.flavour + 1) % FLAVOURS.length);
    const goPrev = () =>
      changeFlavour((st.flavour - 1 + FLAVOURS.length) % FLAVOURS.length);

    /* ─── Interactions ─── */
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "ArrowRight") goNext();
      else if (e.key === "ArrowUp" || e.key === "ArrowLeft") goPrev();
    };
    const onWheel = (e: WheelEvent) => {
      st.wheelAccum += e.deltaY;
      window.clearTimeout(st.wheelTimer);
      st.wheelTimer = window.setTimeout(() => (st.wheelAccum = 0), 300);
      if (Math.abs(st.wheelAccum) > 60) {
        st.wheelAccum = 0;
        if (e.deltaY > 0) goNext();
        else goPrev();
      }
    };
    let touchStartX = 0;
    let touchStartY = 0;
    let touchTarget: EventTarget | null = null;
    const onTouchStart = (e: TouchEvent) => {
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      touchTarget = e.target;
    };
    const onTouchEnd = (e: TouchEvent) => {
      if (
        touchTarget instanceof HTMLElement &&
        (touchTarget.closest("button") || touchTarget.closest("a"))
      ) {
        return;
      }
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) < 50 && Math.abs(dy) < 50) return;
      if (Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) goNext();
        else goPrev();
      } else {
        if (dy < 0) goNext();
        else goPrev();
      }
    };

    /* ─── rAF loop ─── */
    const loop = (now: number) => {
      const t = now / 1000;
      st.mx += (st.tmx - st.mx) * 0.06;
      st.my += (st.tmy - st.my) * 0.06;

      for (const p of st.pxEls) {
        const tx = -st.mx * p.depth * 2;
        const ty = -st.my * p.depth * 1.4;
        p.el.style.transform = `translate(${tx}px, ${ty}px)`;
      }

      if (!reduced) {
        for (const f of st.floatEls) {
          const a = t * f.speed + f.phase;
          const tx = Math.cos(a * 0.8) * f.amp * 0.5;
          const ty = Math.sin(a) * f.amp;
          const rot = Math.sin(a * 0.7) * f.rot;
          f.el.style.transform = `translate(${tx}px, ${ty}px) rotate(${rot}deg)`;
        }
      }

      st.rafId = requestAnimationFrame(loop);
    };

    /* ─── Quantity / Add-to-tin ─── */
    const changeQty = (delta: number) => {
      setQuantity((q) => {
        const next = clamp(q + delta, 1, 9);
        if (next !== q && qtyNumRef.current) {
          gsap.fromTo(
            qtyNumRef.current,
            { scale: 1.5 },
            { scale: 1, duration: 0.4, ease: "back.out(3)" },
          );
        }
        return next;
      });
    };

    const spawnMintToTin = (srcCanvas: HTMLCanvasElement) => {
      const btn = addBtnRef.current;
      const tin = myTinRef.current;
      if (!btn || !tin) return;
      const br = btn.getBoundingClientRect();
      const tr = tin.getBoundingClientRect();

      const clone = document.createElement("canvas");
      clone.width = srcCanvas.width;
      clone.height = srcCanvas.height;
      const ctx = clone.getContext("2d")!;
      ctx.drawImage(srcCanvas, 0, 0);
      const size = 64;
      clone.style.cssText = `position:fixed;left:${br.left + br.width / 2 - size / 2}px;top:${br.top + br.height / 2 - size / 2}px;width:${size}px;height:${size}px;pointer-events:none;z-index:9999;opacity:0;`;
      document.body.appendChild(clone);

      const tx = tr.left + tr.width / 2 - size / 2;
      const ty = tr.top + tr.height / 2 - size / 2;
      const x0 = br.left + br.width / 2 - size / 2;
      const y0 = br.top + br.height / 2 - size / 2;

      const tl = gsap.timeline({
        onComplete: () => clone.remove(),
      });
      tl.to(
        clone,
        { opacity: 1, scale: 1, duration: 0.15, ease: "power1.out" },
        0,
      );
      tl.to(
        clone,
        {
          x: tx - x0,
          duration: 0.8,
          ease: "power1.inOut",
        },
        0.15,
      );
      tl.to(
        clone,
        {
          y: ty - y0,
          duration: 0.8,
          ease: "back.in(1.1)",
        },
        0.15,
      );
      tl.to(
        clone,
        {
          rotation: 540,
          scale: 0.35,
          duration: 0.8,
          ease: "power1.in",
        },
        0.15,
      );
      tl.to(clone, { opacity: 0, duration: 0.2 }, 0.8);
    };

    const addToTin = () => {
      if (st.changing) return;
      const q = quantity;
      const spawnOrder = [4, 0, 6, 3, 5];
      const count = Math.min(q, 5);
      for (let i = 0; i < count; i++) {
        const src = st.currentMints[spawnOrder[i]];
        if (src) {
          gsap.delayedCall(i * 0.07, () => spawnMintToTin(src));
        }
      }
      gsap.delayedCall(0.8, () => {
        setTinCount((c) => c + q);
        setQuantity(1);
        const pill = myTinRef.current;
        if (pill) {
          gsap.fromTo(
            pill,
            { scale: 1.14 },
            { scale: 1, duration: 0.7, ease: "elastic.out(1, .4)" },
          );
        }
      });
    };

    /* ─── Pointer ─── */
    const onPointerMove = (e: PointerEvent) => {
      st.tmx = e.clientX / st.W - 0.5;
      st.tmy = e.clientY / st.H - 0.5;
    };

    /* ─── Boot ─── */
    const boot = async () => {
      buildArt();
      buildHeadline(FLAVOURS[0].headline);

      // Load all sheets, lids, fruits
      try {
        const [sheets, lids, fruits] = await Promise.all([
          Promise.all(FLAVOURS.map((f) => loadImage(f.sheet))),
          Promise.all(FLAVOURS.map((f) => loadImage(f.lid))),
          Promise.all(
            FLAVOURS.map((f) =>
              f.fruit ? loadImage(f.fruit) : Promise.resolve(null),
            ),
          ),
        ]);
        st.sheets = sheets;
        st.lids = lids;
        st.fruits = fruits;

        // Wait for fonts
        await document.fonts.ready;
        if (cancelled) return;

        // Populate logo + selector tins from watermelon sheet
        const wmSheet = sheets[0];
        if (logoSlotRef.current) {
          logoSlotRef.current.replaceChildren(cutSprite(wmSheet, CROPS.logo));
        }
        st.selButtons = Array.from(
          selRef.current!.querySelectorAll<HTMLButtonElement>(".sel-btn"),
        );
        st.selButtons.forEach((btn, i) => {
          const slot = btn.querySelector(".sel-slot") as HTMLDivElement;
          slot.replaceChildren(
            cutSprite(wmSheet, CROPS[`sel${i}` as keyof typeof CROPS]),
          );
          btn.addEventListener("click", () => {
            if (!st.changing) changeFlavour(i);
          });
        });

        // Initial art
        swapArt(0);
        layout();
        st.ready = true;

        // Show art + burst-in
        art.style.visibility = "visible";
        if (!reduced) {
          buildBurstIn(true);
        } else {
          gsap.set(
            [
              st.lidSlot!.firstElementChild!,
              st.splashSlot!.firstElementChild!,
              st.fruitSlot!.firstElementChild!,
              st.stickerEl!,
              descWrapRef.current!,
              counterRef.current!,
            ],
            { clearProps: "all" },
          );
        }

        // Start rAF loop
        st.rafId = requestAnimationFrame(loop);
      } catch (err) {
        console.error("Cluley hero boot failed:", err);
      }
    };

    // Events
    window.addEventListener("resize", layout);
    window.addEventListener("keydown", onKey);
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("pointermove", onPointerMove);
    stage.addEventListener("touchstart", onTouchStart, { passive: true });
    stage.addEventListener("touchend", onTouchEnd, { passive: true });

    upArrowRef.current?.addEventListener("click", goPrev);
    downArrowRef.current?.addEventListener("click", goNext);
    minusRef.current?.addEventListener("click", () => changeQty(-1));
    plusRef.current?.addEventListener("click", () => changeQty(1));
    addBtnRef.current?.addEventListener("click", addToTin);

    boot();

    return () => {
      cancelled = true;
      window.removeEventListener("resize", layout);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("touchstart", onTouchStart);
      stage.removeEventListener("touchend", onTouchEnd);
      cancelAnimationFrame(st.rafId);
      gsap.killTweensOf("*");
    };
  }, []);

  /* ─── Selector buttons ─── */
  return (
    <div
      ref={rootRef}
      className={`cluley-root ${dmSans.className} ${archivo.variable} ${dmSans.variable}`}
    >
      <style>{CSS}</style>

      {/* backgrounds */}
      <div
        ref={baseBgRef}
        className="bg"
        style={{
          background:
            "radial-gradient(120% 120% at 8% 0%, #ffcdc9 0%, #f0847c 78%)",
        }}
      />
      <div ref={floodBgRef} className="bg flood" />

      {/* grain */}
      <svg className="grain" aria-hidden="true">
        <defs>
          <filter id="cl-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.9"
              numOctaves="2"
              stitchTiles="stitch"
            />
          </filter>
          <pattern
            id="cl-grain-pat"
            width="160"
            height="160"
            patternUnits="userSpaceOnUse"
          >
            <rect width="160" height="160" filter="url(#cl-grain)" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#cl-grain-pat)" />
      </svg>

      {/* stage */}
      <main ref={stageRef} className="stage">
        {/* logo */}
        <a
          ref={logoSlotRef as unknown as React.RefObject<HTMLAnchorElement>}
          className="logo-slot"
          aria-label="Cluley"
          href="#"
          onClick={(e) => e.preventDefault()}
        />

        {/* nav */}
        <nav ref={navRef} className="nav">
          {["Flavours", "Our story", "Delivery"].map((label, i) => (
            <a
              key={label}
              href="#"
              className={`nav-link${i === 0 ? " is-active" : ""}`}
              onClick={(e) => e.preventDefault()}
            >
              {label}
              <svg
                className="squiggle"
                viewBox="0 0 68 7"
                preserveAspectRatio="none"
              >
                <path
                  d="M1 4c5-5 8 5 13 0s8 5 13 0 8 5 13 0 8 5 13 0 8 5 13 0"
                  fill="none"
                  stroke="#2b1014"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </a>
          ))}
        </nav>

        {/* my tin */}
        <button ref={myTinRef} className="mytin" aria-label="My tin">
          <svg
            viewBox="0 0 24 24"
            width="24"
            height="24"
            className="mytin-icon"
          >
            <rect
              x="3"
              y="5"
              width="18"
              height="14"
              rx="2"
              fill="none"
              stroke="#2b1014"
              strokeWidth="1.7"
            />
            <path d="M3 9h18" stroke="#2b1014" strokeWidth="1.7" />
          </svg>
          <span className="mytin-text">My tin</span>
          <span ref={tinCountRef} className="mytin-counter">
            0
          </span>
        </button>

        {/* label row */}
        <div className="label-row">
          <svg
            viewBox="0 0 20 20"
            width="18"
            height="18"
            className="label-star"
          >
            <polygon points={star8()} fill="#2b1014" />
          </svg>
          <span className="label-text">SUGAR-FREE MINTS</span>
          <span className="label-rule" />
          <span ref={counterRef} className="label-counter">
            01 / 05
          </span>
        </div>

        {/* art layer */}
        <div ref={artRef} className="art" style={{ visibility: "hidden" }} />

        {/* description */}
        <div ref={descWrapRef} className="desc-wrap">
          <p ref={descRef} className="desc">
            Juicy watermelon, a cool mint finish and absolutely no sugar. 50
            mints in a pocket tin.
          </p>
          <a
            ref={ingredientsRef}
            href="#"
            className="ingredients"
            onClick={(e) => e.preventDefault()}
          >
            Ingredients &amp; nutrition <span className="plus">+</span>
          </a>
        </div>

        {/* controls */}
        <div className="controls">
          <div className="qty-pill">
            <button
              ref={minusRef}
              className="qty-btn"
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span ref={qtyNumRef} className="qty-num">
              1
            </span>
            <button
              ref={plusRef}
              className="qty-btn"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
          <button ref={addBtnRef} className="add-btn" aria-label="Add to tin">
            <span>Add to tin</span>
            <span className="divider" />
            <span ref={priceRef} className="price">
              £2.90
            </span>
          </button>
        </div>

        {/* selector */}
        <div ref={selRef} className="selector">
          {FLAVOURS.map((f, i) => (
            <button
              key={f.id}
              className={`sel-btn${i === 0 ? " is-active" : ""}`}
              aria-label={f.headline.join(" ")}
            >
              <div className="sel-slot" />
              <span className="sel-dot" />
            </button>
          ))}
        </div>

        {/* arrows */}
        <button
          ref={upArrowRef}
          className="arrow arrow-up"
          aria-label="Previous flavour"
        >
          <svg viewBox="0 0 24 24" width="22" height="22">
            <path
              d="M6 14l6-6 6 6"
              fill="none"
              stroke="#2b1014"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <button
          ref={downArrowRef}
          className="arrow arrow-down"
          aria-label="Next flavour"
        >
          <svg viewBox="0 0 24 24" width="22" height="22">
            <path
              d="M6 10l6 6 6-6"
              fill="none"
              stroke="#2b1014"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </main>
    </div>
  );
}

/* ─────────────────────────── CSS ─────────────────────────── */

const CSS = `
html, body {
  height: 100%;
  overflow: hidden;
  touch-action: none;
  -webkit-font-smoothing: antialiased;
  margin: 0;
}
body { font-family: var(--font-dm-sans), system-ui, sans-serif; font-weight: 500; font-size: 15px; line-height: 1.4; }
.cluley-root { position: fixed; inset: 0; overflow: hidden; }
.bg { position: fixed; inset: 0; pointer-events: none; }
.bg.flood { z-index: 1; clip-path: circle(0px at 50% 50%); }
.grain { position: fixed; inset: 0; width: 100%; height: 100%; opacity: .06; mix-blend-mode: multiply; pointer-events: none; z-index: 2; }
.stage { position: fixed; left: 0; top: 0; transform-origin: 0 0; z-index: 3; }

/* ─── Logo ─── */
.logo-slot { position: absolute; left: 55px; top: 15px; width: 187px; height: 50px; display: block; }

/* ─── Nav ─── */
.nav { position: absolute; left: 519px; top: 34px; display: flex; gap: 47px; }
.nav-link { position: relative; color: #2b1014; text-decoration: none; font-weight: 700; font-size: 15.5px; letter-spacing: -.01em; padding-bottom: 10px; }
.nav-link .squiggle { position: absolute; left: 0; bottom: 0; width: 100%; height: 7px; opacity: 0; transition: opacity .3s; }
.nav-link.is-active .squiggle, .nav-link:hover .squiggle { opacity: 1; }

/* ─── My tin ─── */
.mytin { position: absolute; right: 83px; top: 16px; width: 166px; height: 53px; border-radius: 99px; background: #fff5ea; border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 10px; padding: 0; transition: transform .4s; }
.mytin:hover { transform: scale(1.04); }
.mytin-text { color: #2b1014; font-weight: 800; font-size: 15.5px; }
.mytin-counter { min-width: 28px; height: 28px; border-radius: 99px; background: #2b1014; color: #fff5ea; font-size: 13px; font-weight: 700; display: inline-flex; align-items: center; justify-content: center; padding: 0 6px; }

/* ─── Label row ─── */
.label-row { position: absolute; left: 56px; top: 94px; display: flex; align-items: center; gap: 12px; font-weight: 800; font-size: 11.5px; letter-spacing: .17em; text-transform: uppercase; color: #2b1014; }
.label-rule { width: 32px; height: 1.5px; background: #2b1014; }
.label-counter { font-weight: 800; }

/* ─── Art ─── */
.art { position: absolute; left: 0; top: 0; transform-origin: 0 0; }
.hl { display: block; }
.hl-line { display: block; overflow: hidden; padding: .09em .12em .02em .02em; margin: -.09em -.12em -.02em -.02em; }
.hl-ch { display: inline-block; }
.sticker-svg { overflow: visible; }

/* ─── Description ─── */
.desc-wrap { position: absolute; left: 56px; bottom: 105px; width: 360px; color: #2b1014; }
.desc { margin: 0; font-weight: 500; font-size: 15.5px; line-height: 1.42; min-height: 44px; }
.ingredients { display: inline-flex; align-items: center; gap: 12px; margin-top: 13px; color: #2b1014; font-weight: 800; font-size: 14px; text-decoration: underline; text-underline-offset: 4px; text-decoration-thickness: 1.5px; }

/* ─── Controls ─── */
.controls { position: absolute; left: 56px; bottom: 25px; display: flex; gap: 16px; align-items: center; }
.qty-pill { width: 124px; height: 53px; border-radius: 99px; background: #fff5ea; display: flex; align-items: center; justify-content: space-between; padding: 0 18px; font-weight: 800; font-size: 16px; color: #2b1014; }
.qty-btn { width: 26px; height: 26px; border: none; background: transparent; cursor: pointer; font-size: 24px; line-height: 1; color: #2b1014; padding: 0; font-weight: 700; }
.qty-btn:active { transform: scale(.8); }
.qty-num { min-width: 16px; text-align: center; }
.add-btn { height: 53px; padding: 0 30px; border-radius: 99px; background: #fff5ea; border: none; cursor: pointer; display: flex; align-items: center; gap: 14px; font-weight: 800; font-size: 16px; color: #2b1014; transition: background .4s cubic-bezier(.2,.7,.1,1), color .4s, transform .4s cubic-bezier(.2,.7,.1,1); }
.add-btn:hover { background: #2b1014; color: #fff5ea; transform: translateY(-2px); }
.add-btn:active { transform: scale(.96); }
.add-btn .divider { width: 1.5px; height: 20px; background: currentColor; opacity: .6; }
.add-btn .price { font-weight: 800; }

/* ─── Selector ─── */
.selector { position: absolute; right: 34px; top: 216px; width: 73px; display: flex; flex-direction: column; gap: 5px; }
.sel-btn { position: relative; width: 73px; height: 68px; border: none; background: transparent; cursor: pointer; padding: 0; filter: saturate(.85); transition: filter .2s; }
.sel-btn.is-active { filter: none; }
.sel-slot { width: 100%; height: 100%; transition: transform .25s; }
.sel-btn:hover .sel-slot { transform: scale(1.1) rotate(-6deg); }
.sel-btn.is-active .sel-slot { transform: scale(1.18); }
.sel-dot { position: absolute; left: -10px; top: 50%; width: 5px; height: 5px; border-radius: 99px; background: #2b1014; transform: translateY(-50%) scale(0); transition: transform .4s; }
.sel-btn.is-active .sel-dot { transform: translateY(-50%) scale(1); }

/* ─── Arrows ─── */
.arrow { position: absolute; right: 51px; width: 42px; height: 42px; border-radius: 99px; border: 1.6px solid #2b1014; background: transparent; cursor: pointer; display: flex; align-items: center; justify-content: center; padding: 0; transition: background .2s; }
.arrow:hover { background: #2b1014; }
.arrow:hover svg path { stroke: #fff5ea; }
.arrow:active { transform: scale(.9); }
.arrow-up { top: 171px; }
.arrow-down { top: 583px; }

/* ─── Phone layout ─── */
html.m .nav { display: none; }
html.m .arrow { display: none; }
html.m .ingredients { display: none; }
html.m .logo-slot { left: 22px; top: 20px; width: 128px; height: 34px; }
html.m .mytin { right: 20px; top: 14px; height: 46px; padding: 0 12px 0 14px; }
html.m .mytin-text { font-size: 0; width: 0; overflow: hidden; }
html.m .label-row { left: 24px; top: 84px; font-size: 10.5px; }
html.m .desc-wrap { left: 24px; right: auto; bottom: calc(150px + var(--sb, 0px)); width: 290px; }
html.m .desc { font-size: 14px; line-height: 1.38; min-height: 58px; }
html.m .selector { right: auto; left: 20px; top: auto; bottom: calc(84px + var(--sb, 0px)); flex-direction: row; gap: 4px; width: auto; }
html.m .sel-btn { width: 52px; height: 48px; }
html.m .sel-dot { left: 50%; top: auto; bottom: -6px; transform: translateX(-50%) scale(0); }
html.m .sel-btn.is-active .sel-dot { transform: translateX(-50%) scale(1); }
html.m .controls { left: 24px; right: 24px; bottom: calc(20px + var(--sb, 0px)); gap: 12px; }
html.m .qty-pill { width: 118px; height: 52px; flex: 0 0 118px; }
html.m .add-btn { flex: 1; height: 52px; padding: 0 18px; justify-content: center; }
html.m .add-btn:hover { background: #fff5ea; color: #2b1014; transform: none; }
`;
