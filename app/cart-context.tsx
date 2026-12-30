"use client";

import {
  createContext,
  useContext,
  useState,
  useRef,
  useCallback,
  type ReactNode,
  type RefObject,
} from "react";
import gsap from "gsap";

export type CartItem = {
  variantId: string;
  name: string;
  subtitle: string;
  price: number;
  qty: number;
  bottleImage: string;
};

export type CheckoutStep = "cart" | "shipping" | "processing" | "success";

type CartContextType = {
  items: CartItem[];
  count: number;
  total: number;
  isOpen: boolean;
  step: CheckoutStep;
  orderNumber: string;
  shipping: { name: string; email: string; address: string; city: string };
  setShipping: (s: CartContextType["shipping"]) => void;
  addToCart: (
    item: Omit<CartItem, "qty">,
    qty: number,
    sourceEl?: HTMLElement,
  ) => void;
  removeItem: (id: string) => void;
  updateQty: (id: string, qty: number) => void;
  open: () => void;
  close: () => void;
  setStep: (s: CheckoutStep) => void;
  placeOrder: () => void;
  cartIconRef: RefObject<HTMLButtonElement | null>;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState<CheckoutStep>("cart");
  const [orderNumber, setOrderNumber] = useState("");
  const [shipping, setShipping] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
  });
  const cartIconRef = useRef<HTMLButtonElement | null>(null);

  const count = items.reduce((s, i) => s + i.qty, 0);
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);

  const flyToCart = useCallback((fromEl: HTMLElement, image: string) => {
    const icon = cartIconRef.current;
    if (!icon) return;
    const from = fromEl.getBoundingClientRect();
    const to = icon.getBoundingClientRect();
    const sx = from.left + from.width / 2 - 30;
    const sy = from.top + from.height / 2 - 30;
    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    const dy = to.top + to.height / 2 - (from.top + from.height / 2);

    const flyer = document.createElement("div");
    flyer.style.cssText = `position:fixed;left:${sx}px;top:${sy}px;width:60px;height:60px;z-index:100;pointer-events:none;filter:drop-shadow(0 10px 20px rgba(49,24,30,0.35));`;
    flyer.innerHTML = `<img src="${image}" alt="" style="width:100%;height:100%;object-fit:contain;" />`;
    document.body.appendChild(flyer);

    gsap
      .timeline({ onComplete: () => flyer.remove() })
      .to(flyer, { x: dx * 0.45, y: -110, duration: 0.42, ease: "power2.out" })
      .to(flyer, {
        x: dx,
        y: dy,
        scale: 0.25,
        duration: 0.62,
        ease: "power2.in",
      })
      .to(flyer, { opacity: 0, duration: 0.18 }, "-=0.18");

    gsap.fromTo(
      icon,
      { scale: 1.35 },
      { scale: 1, duration: 0.8, ease: "elastic.out(1, 0.4)", delay: 0.92 },
    );
  }, []);

  const addToCart = useCallback(
    (item: Omit<CartItem, "qty">, qty: number, sourceEl?: HTMLElement) => {
      if (sourceEl) flyToCart(sourceEl, item.bottleImage);

      setItems((prev) => {
        const existing = prev.find((i) => i.variantId === item.variantId);
        if (existing) {
          return prev.map((i) =>
            i.variantId === item.variantId ? { ...i, qty: i.qty + qty } : i,
          );
        }
        return [...prev, { ...item, qty }];
      });

      setTimeout(() => {
        setStep("cart");
        setIsOpen(true);
      }, 950);
    },
    [flyToCart],
  );

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((i) => i.variantId !== id));
  }, []);

  const updateQty = useCallback((id: string, qty: number) => {
    if (qty < 1) {
      setItems((prev) => prev.filter((i) => i.variantId !== id));
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.variantId === id ? { ...i, qty } : i)),
    );
  }, []);

  const open = useCallback(() => {
    setStep("cart");
    setIsOpen(true);
  }, []);

  const close = useCallback(() => setIsOpen(false), []);

  const placeOrder = useCallback(() => {
    setStep("processing");
    setOrderNumber(`NYX-${Math.floor(100000 + Math.random() * 900000)}`);
    setTimeout(() => setStep("success"), 2000);
    setTimeout(() => {
      setIsOpen(false);
      setItems([]);
      setShipping({ name: "", email: "", address: "", city: "" });
    }, 5500);
  }, []);

  return (
    <CartContext.Provider
      value={{
        items,
        count,
        total,
        isOpen,
        step,
        orderNumber,
        shipping,
        setShipping,
        addToCart,
        removeItem,
        updateQty,
        open,
        close,
        setStep,
        placeOrder,
        cartIconRef,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
