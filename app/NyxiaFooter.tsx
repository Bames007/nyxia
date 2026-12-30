"use client";

import { useEffect, useState } from "react";

function CopyrightYear() {
  const [year, setYear] = useState<string>("2026");

  useEffect(() => {
    setYear(String(new Date().getFullYear()));
  }, []);

  return <>{year}</>;
}

export default function NyxiaFooter() {
  return (
    <footer
      style={{
        background: "#31181E",
        color: "#E9E1D6",
        fontFamily: "var(--font-body), 'Inter Tight', sans-serif",
      }}
      className="relative w-full border-t border-[#E9E1D6]/15"
    >
      <div
        className="max-w-[1440px] mx-auto py-14 md:py-16 flex flex-col gap-10"
        style={{ paddingInline: "clamp(1.15rem, 5vw, 5rem)" }}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="flex flex-col gap-2">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#E9E1D6]/55">
              Atelier Archive
            </span>
            <a
              href="#hero"
              style={{
                fontFamily: "var(--font-script), 'Parisienne', cursive",
              }}
              className="text-[3rem] leading-none w-fit"
            >
              Nyxia Essence
            </a>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center gap-x-8 gap-y-3 text-[10px] uppercase tracking-[0.26em]"
          >
            <a
              href="#hero"
              className="text-[#E9E1D6]/75 hover:text-[#E9E1D6] whitespace-nowrap transition-colors"
            >
              Hero
            </a>
            <a
              href="#product-view"
              className="text-[#E9E1D6]/75 hover:text-[#E9E1D6] whitespace-nowrap transition-colors"
            >
              Product View
            </a>
            <a
              href="#ingredients"
              className="text-[#E9E1D6]/75 hover:text-[#E9E1D6] whitespace-nowrap transition-colors"
            >
              Ingredients
            </a>
          </nav>
        </div>

        <div className="pt-6 border-t border-[#E9E1D6]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[10px] uppercase tracking-[0.24em] text-[#E9E1D6]/55">
          <span>
            © <CopyrightYear /> Nyxia Essence
          </span>
          <span>
            Built by{" "}
            <a
              href="https://www.ebcomtechnologies.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E9E1D6]/85 hover:text-[#E9E1D6] underline underline-offset-4 transition-colors"
            >
              EBCom Technologies
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
