"use client";

import { useEffect, useRef } from "react";

const SIZE = 62;
// Exact nozzle tip where the mist exits
const NOZZLE_X = 9;
const NOZZLE_Y = 14;

interface Droplet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  life: number;
  maxLife: number;
  drag: number;
  gravity: number;
  kind: "vapor" | "mist" | "sparkle";
  rgb: string;
}

function parseRgb(input: string): [number, number, number] | null {
  const match = input.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
  if (!match) return null;
  return [Number(match[1]), Number(match[2]), Number(match[3])];
}

function getLuminance(r: number, g: number, b: number): number {
  const toLin = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLin(r) + 0.7152 * toLin(g) + 0.0722 * toLin(b);
}

function detectDarkSurface(
  x: number,
  y: number,
  cursorEl: HTMLElement,
  canvasEl: HTMLCanvasElement,
): boolean {
  const prevC = cursorEl.style.visibility;
  const prevA = canvasEl.style.visibility;
  cursorEl.style.visibility = "hidden";
  canvasEl.style.visibility = "hidden";
  const stack = document.elementsFromPoint(x, y);
  cursorEl.style.visibility = prevC;
  canvasEl.style.visibility = prevA;

  for (const el of stack) {
    const cs = window.getComputedStyle(el);
    const bg = cs.backgroundColor;
    const rgb = parseRgb(bg);
    if (rgb) {
      const alphaMatch = bg.match(/rgba?\([^,]+,[^,]+,[^,]+,\s*([0-9.]+)\)/i);
      const alpha = alphaMatch ? Number(alphaMatch[1]) : 1;
      if (alpha > 0.15) {
        return getLuminance(rgb[0], rgb[1], rgb[2]) < 0.34;
      }
    }
    const bgImg = cs.backgroundImage;
    if (bgImg && bgImg.includes("gradient")) {
      // Dark teal / deep wine / obsidian gradients
      if (
        bgImg.includes("0F2024") ||
        bgImg.includes("0B2429") ||
        bgImg.includes("13353B") ||
        bgImg.includes("31181E") ||
        bgImg.includes("244046")
      ) {
        return true;
      }
      return false;
    }
  }
  return false;
}

export default function PerfumeCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cursor = cursorRef.current;
    const canvas = canvasRef.current;
    if (!cursor || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    document.documentElement.classList.add("nx-hide-cursor");

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let tx = x;
    let ty = y;
    let raf = 0;
    let frameCount = 0;
    let isDarkBg = false;

    const droplets: Droplet[] = [];

    const spawnMist = (originX: number, originY: number, dark: boolean) => {
      const baseAngle = (-142 * Math.PI) / 180;
      const spread = 0.68; // Wider, richer fan

      const vaporPalette = dark
        ? ["233, 225, 214", "204, 183, 152", "180, 218, 222"]
        : ["242, 236, 227", "204, 183, 152", "72, 30, 32"];

      const mistPalette = dark
        ? ["249, 246, 240", "233, 225, 214", "214, 193, 162"]
        : ["72, 30, 32", "107, 48, 52", "242, 236, 227"];

      // 1. Big billowing fragrance cloud
      for (let i = 0; i < 22; i++) {
        const angle = baseAngle + (Math.random() - 0.5) * spread * 1.15;
        const speed = 2.6 + Math.random() * 6.4;
        droplets.push({
          x: originX + (Math.random() - 0.5) * 4,
          y: originY + (Math.random() - 0.5) * 4,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 14 + Math.random() * 22,
          alpha: dark
            ? 0.24 + Math.random() * 0.14
            : 0.34 + Math.random() * 0.16,
          life: 0,
          maxLife: 54 + Math.random() * 34,
          drag: 0.925,
          gravity: -0.022,
          kind: "vapor",
          rgb: vaporPalette[i % vaporPalette.length],
        });
      }

      // 2. High-velocity micro-droplets with directional streaks
      for (let i = 0; i < 64; i++) {
        const angle = baseAngle + (Math.random() - 0.5) * spread;
        const speed = 5 + Math.random() * 14.5;
        droplets.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 1.2 + Math.random() * 3.1,
          alpha: dark
            ? 0.65 + Math.random() * 0.3
            : 0.62 + Math.random() * 0.32,
          life: 0,
          maxLife: 32 + Math.random() * 36,
          drag: 0.92,
          gravity: 0.065,
          kind: "mist",
          rgb: mistPalette[i % mistPalette.length],
        });
      }

      // 3. Soft gold/cream glass glints (no harsh neon sparkles)
      for (let i = 0; i < 12; i++) {
        const angle = baseAngle + (Math.random() - 0.5) * spread * 0.9;
        const speed = 4 + Math.random() * 10;
        droplets.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 1.6 + Math.random() * 2.2,
          alpha: 0.85,
          life: 0,
          maxLife: 24 + Math.random() * 18,
          drag: 0.93,
          gravity: 0.02,
          kind: "sparkle",
          rgb: dark ? "230, 201, 158" : "184, 144, 94",
        });
      }
    };

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };

    const onDown = (e: PointerEvent) => {
      const dark = detectDarkSurface(e.clientX, e.clientY, cursor, canvas);
      cursor.classList.toggle("nx-on-dark", dark);
      spawnMist(e.clientX, e.clientY, dark);

      cursor.classList.remove("nx-is-spraying");
      void cursor.offsetWidth;
      cursor.classList.add("nx-is-spraying");
    };

    const onOver = (e: PointerEvent) => {
      const t = e.target as HTMLElement | null;
      if (!t || typeof t.closest !== "function") return;
      const interactive = t.closest(
        "button, a, input, textarea, select, [role='button'], [data-cursor-hover]",
      );
      cursor.classList.toggle("nx-is-hovering", !!interactive);
    };

    const onLeave = () => {
      cursor.style.opacity = "0";
    };
    const onEnter = () => {
      cursor.style.opacity = "1";
    };

    const tick = () => {
      x += (tx - x) * 0.22;
      y += (ty - y) * 0.22;

      // Throttled background contrast sampling every 8 frames
      frameCount += 1;
      if (frameCount % 8 === 0) {
        const nextDark = detectDarkSurface(x, y, cursor, canvas);
        if (nextDark !== isDarkBg) {
          isDarkBg = nextDark;
          cursor.classList.toggle("nx-on-dark", isDarkBg);
        }
      }

      cursor.style.transform = `translate3d(${x - NOZZLE_X}px, ${y - NOZZLE_Y}px, 0)`;

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = droplets.length - 1; i >= 0; i--) {
        const d = droplets[i];
        d.life += 1;
        if (d.life >= d.maxLife) {
          droplets.splice(i, 1);
          continue;
        }

        d.vx *= d.drag;
        d.vy = d.vy * d.drag + d.gravity;
        d.x += d.vx + (Math.random() - 0.5) * 0.45;
        d.y += d.vy + (Math.random() - 0.5) * 0.45;

        const progress = d.life / d.maxLife;
        const fade = Math.pow(1 - progress, 1.45);
        const a = d.alpha * fade;

        if (d.kind === "vapor") {
          const r = d.size * (0.85 + progress * 2.1);
          const grad = ctx.createRadialGradient(d.x, d.y, 0, d.x, d.y, r);
          grad.addColorStop(0, `rgba(${d.rgb}, ${a})`);
          grad.addColorStop(0.55, `rgba(${d.rgb}, ${a * 0.45})`);
          grad.addColorStop(1, `rgba(${d.rgb}, 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
          ctx.fill();
        } else if (d.kind === "mist") {
          // Slight velocity trail for realistic pressurized motion
          const tailX = d.x - d.vx * 1.4;
          const tailY = d.y - d.vy * 1.4;
          ctx.strokeStyle = `rgba(${d.rgb}, ${a * 0.65})`;
          ctx.lineWidth = Math.max(0.7, d.size * 0.65);
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(tailX, tailY);
          ctx.lineTo(d.x, d.y);
          ctx.stroke();

          ctx.fillStyle = `rgba(${d.rgb}, ${a})`;
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.size * 0.6, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(${d.rgb}, ${a})`;
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    raf = requestAnimationFrame(tick);

    return () => {
      document.documentElement.classList.remove("nx-hide-cursor");
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerover", onOver);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 9998,
        }}
      />

      <div
        ref={cursorRef}
        className="nx-perfume-cursor"
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: SIZE,
          height: SIZE,
          pointerEvents: "none",
          zIndex: 9999,
          willChange: "transform",
        }}
      >
        <svg width={SIZE} height={SIZE} viewBox="0 0 62 62" fill="none">
          <defs>
            <linearGradient
              id="nx-flacon-body"
              x1="22"
              y1="22"
              x2="46"
              y2="54"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="var(--nx-c-body-hi)" />
              <stop offset="55%" stopColor="var(--nx-c-body-mid)" />
              <stop offset="100%" stopColor="var(--nx-c-body-lo)" />
            </linearGradient>
            <linearGradient
              id="nx-flacon-glass"
              x1="22"
              y1="43"
              x2="46"
              y2="57"
              gradientUnits="userSpaceOnUse"
            >
              <stop
                offset="0%"
                stopColor="var(--nx-c-glass-hi)"
                stopOpacity="0.92"
              />
              <stop
                offset="100%"
                stopColor="var(--nx-c-glass-lo)"
                stopOpacity="0.96"
              />
            </linearGradient>
            <linearGradient
              id="nx-wood-cap"
              x1="16"
              y1="14"
              x2="36"
              y2="28"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#D6A977" />
              <stop offset="50%" stopColor="#A67449" />
              <stop offset="100%" stopColor="#663F22" />
            </linearGradient>
            <linearGradient
              id="nx-nozzle-metal"
              x1="8"
              y1="12"
              x2="25"
              y2="24"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#E9D2B0" />
              <stop offset="60%" stopColor="#9C7146" />
              <stop offset="100%" stopColor="#481E20" />
            </linearGradient>
          </defs>

          {/* Angled atomizer collar & spray nozzle anchored at (9, 14) */}
          <g className="nx-cursor-nozzle">
            <path
              d="M9 14 L23 18.5 L22 25 L10 19.5 Z"
              fill="url(#nx-nozzle-metal)"
              stroke="var(--nx-c-stroke)"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            <circle cx="9.2" cy="14.5" r="1.4" fill="var(--nx-c-stroke)" />
            {/* Wooden cap tilted slightly for signature Nyxia silhouette */}
            <rect
              x="21"
              y="11"
              width="15"
              height="12"
              rx="4.5"
              transform="rotate(14 28.5 17)"
              fill="url(#nx-wood-cap)"
              stroke="var(--nx-c-stroke)"
              strokeWidth="1.2"
            />
            {/* Wood grain lines */}
            <path
              d="M25 14.5 L32 16.5 M24 18 L31 20"
              stroke="#481E20"
              strokeOpacity="0.35"
              strokeWidth="0.9"
              strokeLinecap="round"
            />
          </g>

          {/* Neck */}
          <path
            d="M27 24 H39 V29 H27 Z"
            fill="url(#nx-flacon-body)"
            stroke="var(--nx-c-stroke)"
            strokeWidth="1.2"
          />

          {/* Matte cylindrical Nyxia bottle body */}
          <path
            d="M20 32 C20 29.8, 22.2 28.8, 25 28.8 H41 C43.8 28.8, 46 29.8, 46 32 V45.5 H20 Z"
            fill="url(#nx-flacon-body)"
            stroke="var(--nx-c-stroke)"
            strokeWidth="1.3"
          />

          {/* Frosted glass lower base */}
          <path
            d="M20 45.5 H46 V53.5 C46 56.2, 43.8 58, 41 58 H25 C22.2 58, 20 56.2, 20 53.5 Z"
            fill="url(#nx-flacon-glass)"
            stroke="var(--nx-c-stroke)"
            strokeWidth="1.3"
          />

          {/* Specular highlight strip */}
          <rect
            x="23.2"
            y="31.5"
            width="3.2"
            height="23.5"
            rx="1.6"
            fill="#F9F6F0"
            opacity="0.52"
          />

          {/* Subtle label bar */}
          <line
            x1="28"
            y1="37.5"
            x2="40"
            y2="37.5"
            stroke="var(--nx-c-stroke)"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.7"
          />
          <line
            x1="30"
            y1="41"
            x2="38"
            y2="41"
            stroke="var(--nx-c-stroke)"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.45"
          />
        </svg>
      </div>

      <style>{cursorStyles}</style>
    </>
  );
}

const cursorStyles = `
html.nx-hide-cursor,
html.nx-hide-cursor * {
  cursor: none !important;
}
html.nx-hide-cursor input,
html.nx-hide-cursor textarea {
  cursor: text !important;
}

.nx-perfume-cursor {
  --nx-c-stroke: #481E20;
  --nx-c-body-hi: #F2ECE3;
  --nx-c-body-mid: #E3D9CB;
  --nx-c-body-lo: #C7B6A2;
  --nx-c-glass-hi: #EFE9DF;
  --nx-c-glass-lo: #B8A58E;
  filter: drop-shadow(0 8px 16px rgba(49, 24, 30, 0.28));
  transition: opacity 0.25s ease, filter 0.3s ease;
}

.nx-perfume-cursor.nx-on-dark {
  --nx-c-stroke: #F2ECE3;
  --nx-c-body-hi: #6A373B;
  --nx-c-body-mid: #481E20;
  --nx-c-body-lo: #2B1014;
  --nx-c-glass-hi: #9CB4B7;
  --nx-c-glass-lo: #4A6A6E;
  filter: drop-shadow(0 8px 18px rgba(10, 24, 28, 0.55));
}

.nx-perfume-cursor svg {
  transform-origin: 9px 14px;
  transition: transform 0.32s cubic-bezier(0.16, 1, 0.3, 1);
}

.nx-perfume-cursor.nx-is-hovering svg {
  transform: scale(1.12);
}

.nx-perfume-cursor.nx-is-spraying svg {
  animation: nx-flacon-recoil 0.36s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes nx-flacon-recoil {
  0%   { transform: scale(1) rotate(0deg); }
  26%  { transform: scale(0.95) rotate(-7deg); }
  100% { transform: scale(1) rotate(0deg); }
}
`;
