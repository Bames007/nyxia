"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Inter_Tight, Parisienne } from "next/font/google";
import { useCart } from "./cart-context";

/* ── fonts — same config as Hero / ProductView ── */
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

export default function CartDrawer() {
  const {
    items,
    count,
    total,
    isOpen,
    step,
    orderNumber,
    shipping,
    setShipping,
    removeItem,
    updateQty,
    close,
    setStep,
    placeOrder,
  } = useCart();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, close]);

  const header = (() => {
    if (step === "success")
      return { kicker: "Order confirmed", title: "Merci" };
    if (step === "processing")
      return { kicker: "One moment", title: "Composing…" };
    if (step === "shipping")
      return { kicker: "Checkout", title: "Your details" };
    return {
      kicker: "Your bag",
      title: items.length === 0 ? "The Selection" : `The Selection (${count})`,
    };
  })();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={close}
            className="fixed inset-0 z-[95] bg-black/40 backdrop-blur-sm"
          />
          <motion.aside
            key="drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping bag"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 32, stiffness: 320 }}
            style={{
              background: "#E9E1D6",
              color: "#481E20",
              fontFamily: "var(--font-body), 'Inter Tight', sans-serif",
            }}
            className={`${body.variable} ${script.variable} fixed right-0 top-0 bottom-0 z-[100] w-full max-w-[480px] flex flex-col shadow-2xl`}
          >
            {/* HEADER */}
            <div
              className="px-7 py-6 border-b"
              style={{ borderColor: "rgba(72,30,32,0.15)" }}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span
                    className="text-[10px] font-semibold uppercase tracking-[0.2em]"
                    style={{ color: "rgba(72,30,32,0.56)" }}
                  >
                    {header.kicker}
                  </span>
                  <h2
                    style={{
                      fontFamily: "var(--font-script), 'Parisienne', cursive",
                      lineHeight: 0.95,
                    }}
                    className="text-[2.4rem] font-normal mt-1"
                  >
                    {header.title}
                  </h2>
                </div>
                <button
                  type="button"
                  aria-label="Close bag"
                  onClick={close}
                  className="w-9 h-9 rounded-full flex items-center justify-center hover:opacity-80 shrink-0 mt-1"
                  style={{ background: "rgba(72,30,32,0.08)" }}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  >
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* CART VIEW */}
            {step === "cart" && (
              <>
                {items.length === 0 ? (
                  <div className="flex-1 flex flex-col items-center justify-center px-10 text-center gap-3">
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center mb-2"
                      style={{ background: "rgba(72,30,32,0.06)" }}
                    >
                      <svg
                        width="26"
                        height="26"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="rgba(72,30,32,0.5)"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                        <path d="M3 6h18" />
                        <path d="M16 10a4 4 0 01-8 0" />
                      </svg>
                    </div>
                    <p
                      style={{
                        fontFamily: "var(--font-script), 'Parisienne', cursive",
                        lineHeight: 1.1,
                      }}
                      className="text-[1.8rem]"
                    >
                      A quiet selection
                    </p>
                    <p
                      className="text-[0.875rem] leading-[1.6]"
                      style={{
                        color: "rgba(72,30,32,0.6)",
                        maxWidth: "26ch",
                      }}
                    >
                      Nothing here yet. Choose a signature above and it will
                      find its way here.
                    </p>
                    <button
                      type="button"
                      onClick={close}
                      className="mt-3 h-[44px] px-6 rounded-full text-[10px] font-semibold uppercase tracking-[0.16em] hover:opacity-90 active:scale-[0.96]"
                      style={{ background: "#481E20", color: "#E9E1D6" }}
                    >
                      Continue browsing
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="flex-1 overflow-y-auto px-7 py-6">
                      <ul className="flex flex-col gap-6">
                        {items.map((item) => (
                          <li
                            key={item.variantId}
                            className="flex gap-4 items-start"
                          >
                            <div
                              className="w-[76px] h-[96px] rounded-[10px] flex items-center justify-center overflow-hidden shrink-0"
                              style={{
                                background: "rgba(204,183,152,0.35)",
                                border: "1px solid rgba(72,30,32,0.12)",
                              }}
                            >
                              <img
                                src={item.bottleImage}
                                alt={item.name}
                                className="w-full h-full object-contain"
                              />
                            </div>
                            <div className="flex-1 min-w-0 flex flex-col gap-1">
                              <div className="flex items-start justify-between gap-2">
                                <div className="min-w-0">
                                  <h3
                                    style={{
                                      fontFamily:
                                        "var(--font-script), 'Parisienne', cursive",
                                      lineHeight: 1.05,
                                    }}
                                    className="text-[1.5rem] font-normal truncate"
                                  >
                                    {item.name}
                                  </h3>
                                  <p
                                    className="text-[10px] font-medium uppercase tracking-[0.14em] mt-1"
                                    style={{ color: "rgba(72,30,32,0.5)" }}
                                  >
                                    {item.subtitle}
                                  </p>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => removeItem(item.variantId)}
                                  className="text-[10px] font-medium uppercase tracking-[0.12em] hover:opacity-60 shrink-0 pt-1"
                                  style={{ color: "rgba(72,30,32,0.5)" }}
                                >
                                  Remove
                                </button>
                              </div>
                              <div className="mt-2 flex items-center justify-between gap-3">
                                <div
                                  className="flex items-center gap-3 h-[36px] rounded-full px-3 text-[13px] font-medium"
                                  style={{
                                    background: "rgba(72,30,32,0.06)",
                                    border: "1px solid rgba(72,30,32,0.12)",
                                  }}
                                >
                                  <button
                                    type="button"
                                    aria-label="Decrease"
                                    onClick={() =>
                                      updateQty(item.variantId, item.qty - 1)
                                    }
                                    className="hover:opacity-60 w-4"
                                  >
                                    −
                                  </button>
                                  <span className="w-4 text-center">
                                    {item.qty}
                                  </span>
                                  <button
                                    type="button"
                                    aria-label="Increase"
                                    onClick={() =>
                                      updateQty(item.variantId, item.qty + 1)
                                    }
                                    className="hover:opacity-60 w-4"
                                  >
                                    +
                                  </button>
                                </div>
                                <span
                                  style={{
                                    fontFamily:
                                      "var(--font-script), 'Parisienne', cursive",
                                    lineHeight: 1,
                                  }}
                                  className="text-[1.4rem]"
                                >
                                  ${item.price * item.qty}
                                </span>
                              </div>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div
                      className="px-7 py-6 border-t"
                      style={{ borderColor: "rgba(72,30,32,0.15)" }}
                    >
                      <div className="flex items-baseline justify-between mb-1">
                        <span
                          className="text-[11px] font-semibold uppercase tracking-[0.14em]"
                          style={{ color: "rgba(72,30,32,0.56)" }}
                        >
                          Subtotal
                        </span>
                        <span
                          style={{
                            fontFamily:
                              "var(--font-script), 'Parisienne', cursive",
                            lineHeight: 1,
                          }}
                          className="text-[2.2rem]"
                        >
                          ${total}
                        </span>
                      </div>
                      <p
                        className="text-[11px] leading-[1.55] mb-4"
                        style={{ color: "rgba(72,30,32,0.5)" }}
                      >
                        Complimentary shipping. Each extrait is hand-numbered in
                        our atelier.
                      </p>
                      <div className="flex flex-col gap-2">
                        <button
                          type="button"
                          onClick={() => setStep("shipping")}
                          className="w-full h-[52px] rounded-full text-[10px] font-semibold uppercase tracking-[0.16em] hover:opacity-90 active:scale-[0.98]"
                          style={{ background: "#481E20", color: "#E9E1D6" }}
                        >
                          Checkout
                        </button>
                        <button
                          type="button"
                          onClick={placeOrder}
                          className="w-full h-[52px] rounded-full text-[10px] font-semibold uppercase tracking-[0.16em] hover:opacity-80 active:scale-[0.98]"
                          style={{
                            background: "rgba(72,30,32,0.08)",
                            color: "#481E20",
                            border: "1px solid rgba(72,30,32,0.2)",
                          }}
                        >
                          Buy Now — ${total}
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </>
            )}

            {/* SHIPPING */}
            {step === "shipping" && (
              <>
                <div className="flex-1 overflow-y-auto px-7 py-6">
                  <div className="flex flex-col gap-4">
                    {(
                      [
                        {
                          key: "name" as const,
                          label: "Full name",
                          type: "text",
                        },
                        {
                          key: "email" as const,
                          label: "Email",
                          type: "email",
                        },
                        {
                          key: "address" as const,
                          label: "Address",
                          type: "text",
                        },
                        { key: "city" as const, label: "City", type: "text" },
                      ] as const
                    ).map(({ key, label, type }) => (
                      <div key={key}>
                        <label
                          className="text-[10px] font-semibold uppercase tracking-[0.14em] block mb-2"
                          style={{ color: "rgba(72,30,32,0.56)" }}
                        >
                          {label}
                        </label>
                        <input
                          type={type}
                          required
                          value={shipping[key]}
                          onChange={(e) =>
                            setShipping({ ...shipping, [key]: e.target.value })
                          }
                          className="w-full h-[48px] rounded-[10px] px-4 text-[14px] outline-none focus:ring-2"
                          style={{
                            background: "rgba(242,236,227,0.6)",
                            border: "1px solid rgba(72,30,32,0.18)",
                            color: "#481E20",
                          }}
                        />
                      </div>
                    ))}
                    <div
                      className="h-[1px] my-1"
                      style={{ background: "rgba(72,30,32,0.15)" }}
                    />
                    <div>
                      <label
                        className="text-[10px] font-semibold uppercase tracking-[0.14em] block mb-2"
                        style={{ color: "rgba(72,30,32,0.56)" }}
                      >
                        Card number
                      </label>
                      <input
                        type="text"
                        placeholder="•••• •••• •••• ••••"
                        className="w-full h-[48px] rounded-[10px] px-4 text-[14px] outline-none"
                        style={{
                          background: "rgba(242,236,227,0.6)",
                          border: "1px solid rgba(72,30,32,0.18)",
                          color: "#481E20",
                        }}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label
                          className="text-[10px] font-semibold uppercase tracking-[0.14em] block mb-2"
                          style={{ color: "rgba(72,30,32,0.56)" }}
                        >
                          Expiry
                        </label>
                        <input
                          type="text"
                          placeholder="MM / YY"
                          className="w-full h-[48px] rounded-[10px] px-4 text-[14px] outline-none"
                          style={{
                            background: "rgba(242,236,227,0.6)",
                            border: "1px solid rgba(72,30,32,0.18)",
                            color: "#481E20",
                          }}
                        />
                      </div>
                      <div>
                        <label
                          className="text-[10px] font-semibold uppercase tracking-[0.14em] block mb-2"
                          style={{ color: "rgba(72,30,32,0.56)" }}
                        >
                          CVC
                        </label>
                        <input
                          type="text"
                          placeholder="•••"
                          className="w-full h-[48px] rounded-[10px] px-4 text-[14px] outline-none"
                          style={{
                            background: "rgba(242,236,227,0.6)",
                            border: "1px solid rgba(72,30,32,0.18)",
                            color: "#481E20",
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="px-7 py-6 border-t"
                  style={{ borderColor: "rgba(72,30,32,0.15)" }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <button
                      type="button"
                      onClick={() => setStep("cart")}
                      className="text-[10px] font-semibold uppercase tracking-[0.14em] hover:opacity-60"
                      style={{ color: "rgba(72,30,32,0.56)" }}
                    >
                      ← Back
                    </button>
                    <span
                      style={{
                        fontFamily: "var(--font-script), 'Parisienne', cursive",
                        lineHeight: 1,
                      }}
                      className="text-[1.8rem]"
                    >
                      ${total}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={placeOrder}
                    className="w-full h-[52px] rounded-full text-[10px] font-semibold uppercase tracking-[0.16em] hover:opacity-90 active:scale-[0.98]"
                    style={{ background: "#481E20", color: "#E9E1D6" }}
                  >
                    Place Order — ${total}
                  </button>
                </div>
              </>
            )}

            {/* PROCESSING */}
            {step === "processing" && (
              <div className="flex-1 flex flex-col items-center justify-center gap-5 px-10 text-center">
                <div className="relative w-20 h-20">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 1.4,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute inset-0 rounded-full border-2"
                    style={{
                      borderColor: "rgba(72,30,32,0.12)",
                      borderTopColor: "#481E20",
                    }}
                  />
                  <div
                    className="absolute inset-3 rounded-full flex items-center justify-center"
                    style={{ background: "rgba(72,30,32,0.05)" }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-script), 'Parisienne', cursive",
                        color: "#481E20",
                      }}
                      className="text-[1.4rem]"
                    >
                      N
                    </span>
                  </div>
                </div>
                <p
                  style={{
                    fontFamily: "var(--font-script), 'Parisienne', cursive",
                    lineHeight: 1.1,
                  }}
                  className="text-[1.8rem]"
                >
                  Composing your order
                </p>
                <p
                  className="text-[0.875rem] leading-[1.6]"
                  style={{ color: "rgba(72,30,32,0.6)", maxWidth: "28ch" }}
                >
                  Each bottle is hand-wrapped and numbered as we speak.
                </p>
              </div>
            )}

            {/* SUCCESS */}
            {step === "success" && (
              <div className="flex-1 flex flex-col items-center justify-center gap-5 px-10 text-center">
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", damping: 14, stiffness: 220 }}
                  className="w-20 h-20 rounded-full flex items-center justify-center"
                  style={{ background: "#481E20" }}
                >
                  <svg
                    width="34"
                    height="34"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#E9E1D6"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                </motion.div>
                <div>
                  <p
                    style={{
                      fontFamily: "var(--font-script), 'Parisienne', cursive",
                      lineHeight: 1,
                    }}
                    className="text-[2.4rem]"
                  >
                    Merci
                  </p>
                  <p
                    className="text-[11px] font-semibold uppercase tracking-[0.18em] mt-2"
                    style={{ color: "rgba(72,30,32,0.56)" }}
                  >
                    Order {orderNumber}
                  </p>
                </div>
                <p
                  className="text-[0.9375rem] leading-[1.65]"
                  style={{ color: "rgba(72,30,32,0.66)", maxWidth: "32ch" }}
                >
                  Your selection is being composed and will arrive in 2–3 days.
                  A receipt has been sent
                  {shipping.email ? ` to ${shipping.email}` : " to your inbox"}.
                </p>
                <button
                  type="button"
                  onClick={close}
                  className="mt-2 h-[48px] px-8 rounded-full text-[10px] font-semibold uppercase tracking-[0.16em] hover:opacity-90 active:scale-[0.96]"
                  style={{ background: "#481E20", color: "#E9E1D6" }}
                >
                  Continue exploring
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
