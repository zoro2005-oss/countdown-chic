import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Product } from "@/data/products";

export type CartItem = Product & { quantity: number };

type CartContextValue = {
  items: CartItem[];
  isOpen: boolean;
  setOpen: (open: boolean) => void;
  addItem: (product: Product, quantity?: number, origin?: { x: number; y: number }) => void;
  updateQuantity: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  count: number;
  subtotal: number;
};

const CartContext = createContext<CartContextValue | null>(null);

function celebrate(origin?: { x: number; y: number }) {
  if (typeof window === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  void import("gsap").then(({ gsap }) => {
    const colors = ["var(--gold)", "var(--violet)", "var(--champagne)"];
    for (let index = 0; index < 18; index += 1) {
      const particle = document.createElement("span");
      particle.className = "confetti-particle";
      particle.style.background = colors[index % colors.length] ?? "var(--gold)";
      document.body.appendChild(particle);
      gsap.set(particle, { x: origin?.x ?? window.innerWidth / 2, y: origin?.y ?? window.innerHeight / 2 });
      gsap.to(particle, { x: `+=${(Math.random() - 0.5) * 220}`, y: `+=${Math.random() * 160 - 100}`, rotation: Math.random() * 720, opacity: 0, duration: 0.8 + Math.random() * 0.5, ease: "power2.out", onComplete: () => particle.remove() });
    }
  });
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem("reveillon31-cart");
      if (stored) setItems(JSON.parse(stored) as CartItem[]);
    } catch { /* Ignore unreadable local storage. */ }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) window.localStorage.setItem("reveillon31-cart", JSON.stringify(items));
  }, [items, hydrated]);

  const value = useMemo<CartContextValue>(() => ({
    items,
    isOpen,
    setOpen,
    addItem: (product, quantity = 1, origin) => {
      setItems((current) => {
        const existing = current.find((item) => item.id === product.id);
        return existing
          ? current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item)
          : [...current, { ...product, quantity }];
      });
      celebrate(origin);
      setOpen(true);
    },
    updateQuantity: (id, quantity) => setItems((current) => current.map((item) => item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item)),
    removeItem: (id) => setItems((current) => current.filter((item) => item.id !== id)),
    clearCart: () => setItems([]),
    count: items.reduce((sum, item) => sum + item.quantity, 0),
    subtotal: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
  }), [items, isOpen, hydrated]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart doit être utilisé dans CartProvider");
  return value;
}