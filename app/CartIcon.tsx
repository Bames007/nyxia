"use client";

import { useCart } from "./cart-context";

export default function CartIcon() {
  const { count, open, cartIconRef } = useCart();

  return (
    <button
      ref={cartIconRef}
      type="button"
      aria-label={`Open bag (${count} item${count === 1 ? "" : "s"})`}
      onClick={open}
      style={{
        background: "rgba(242, 236, 227, 0.86)",
        borderColor: "rgba(72, 30, 32, 0.18)",
        boxShadow: "0 20px 40px -20px rgba(49, 24, 30, 0.45)",
      }}
      className="fixed top-4 right-4 lg:top-6 lg:right-6 z-[90] w-[52px] h-[52px] lg:w-14 lg:h-14 rounded-full border backdrop-blur-md flex items-center justify-center"
    >
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#481E20"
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
          style={{ background: "#481E20", color: "#E9E1D6" }}
          className="absolute -top-1 -right-1 min-w-[20px] h-[20px] rounded-full text-[10px] font-bold flex items-center justify-center px-1"
        >
          {count}
        </span>
      )}
    </button>
  );
}
