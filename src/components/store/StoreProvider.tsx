"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState } from "react";
import { productoPorId } from "@/data/menu";
import { lineTotal } from "@/lib/whatsapp";
import type { CartItem } from "@/types/menu";

const STORAGE_KEY = "pigzas_cart_v3"; // v3: menú con promos reales de los afiches

type Action =
  | { type: "hydrate"; items: CartItem[] }
  | { type: "add"; productId: string; sizeIndex: number; qty: number; note: string }
  | { type: "qty"; key: string; delta: number }
  | { type: "remove"; key: string }
  | { type: "clear" };

const makeKey = (productId: string, sizeIndex: number, note: string) => `${productId}|${sizeIndex}|${note}`;

function reducer(state: CartItem[], a: Action): CartItem[] {
  switch (a.type) {
    case "hydrate":
      return a.items;
    case "add": {
      const key = makeKey(a.productId, a.sizeIndex, a.note);
      const ex = state.find((i) => i.key === key);
      if (ex) return state.map((i) => (i.key === key ? { ...i, qty: Math.min(50, i.qty + a.qty) } : i));
      return [...state, { key, productId: a.productId, sizeIndex: a.sizeIndex, qty: a.qty, note: a.note }];
    }
    case "qty":
      return state
        .map((i) => (i.key === a.key ? { ...i, qty: Math.min(50, i.qty + a.delta) } : i))
        .filter((i) => i.qty > 0);
    case "remove":
      return state.filter((i) => i.key !== a.key);
    case "clear":
      return [];
  }
}

interface Store {
  items: CartItem[];
  count: number;
  subtotal: number;
  add: (productId: string, sizeIndex: number, qty: number, note?: string) => void;
  changeQty: (key: string, delta: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  /** producto abierto en la ficha */
  productId: string | null;
  openProduct: (id: string) => void;
  closeProduct: () => void;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  /** último producto agregado (para el aviso) */
  lastAdded: { name: string; n: number } | null;
}

const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [items, dispatch] = useReducer(reducer, []);
  const [productId, setProductId] = useState<string | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [lastAdded, setLastAdded] = useState<Store["lastAdded"]>(null);
  /** Solo se guarda después de un cambio hecho por el usuario (nunca el carrito vacío inicial). */
  const dirty = useRef(false);
  const act = useCallback((a: Action) => {
    dirty.current = true;
    dispatch(a);
  }, []);

  // Cargar carrito guardado (solo en el cliente, después de hidratar)
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartItem[];
        const valid = parsed.filter((i) => productoPorId.get(i.productId)?.tamanos[i.sizeIndex]);
        dispatch({ type: "hydrate", items: valid });
      }
    } catch {
      /* almacenamiento no disponible */
    }
  }, []);

  useEffect(() => {
    if (!dirty.current) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* noop */
    }
  }, [items]);

  const add = useCallback((pid: string, sizeIndex: number, qty: number, note = "") => {
    act({ type: "add", productId: pid, sizeIndex, qty, note: note.trim() });
    const p = productoPorId.get(pid);
    if (p) setLastAdded((prev) => ({ name: p.nombre, n: (prev?.n ?? 0) + 1 }));
  }, [act]);

  const value = useMemo<Store>(
    () => ({
      items,
      count: items.reduce((s, i) => s + i.qty, 0),
      subtotal: items.reduce((s, i) => s + lineTotal(i), 0),
      add,
      changeQty: (key, delta) => act({ type: "qty", key, delta }),
      remove: (key) => act({ type: "remove", key }),
      clear: () => act({ type: "clear" }),
      productId,
      openProduct: setProductId,
      closeProduct: () => setProductId(null),
      cartOpen,
      setCartOpen,
      lastAdded,
    }),
    [items, add, act, productId, cartOpen, lastAdded],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useStore debe usarse dentro de <StoreProvider>");
  return ctx;
}
