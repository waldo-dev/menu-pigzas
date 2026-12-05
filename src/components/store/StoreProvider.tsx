"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState } from "react";
import { lineTotal } from "@/lib/whatsapp";
import { DEFAULT_FULFILLMENT, FULFILLMENT_KEY, readFulfillment } from "@/lib/fulfillment";
import type { CartItem, Fulfillment } from "@/types/menu";
import type { Storefront, StorefrontProduct } from "@/lib/storefront-schema";

const STORAGE_KEY = "pigzas_cart_v3"; // v3: menú con promos reales de los afiches

type Action =
  | { type: "hydrate"; items: CartItem[] }
  | ({ type: "add" } & Omit<CartItem, "key">)
  | { type: "qty"; key: string; delta: number }
  | { type: "remove"; key: string }
  | { type: "clear" };

const makeKey = (productId: string, sizeIndex: number, note: string) => `${productId}|${sizeIndex}|${note}`;

function reducer(state: CartItem[], a: Action): CartItem[] {
  switch (a.type) {
    case "hydrate":
      return a.items;
    case "add": {
      const { productId, sizeIndex, qty, note, ingredientesPorPizza } = a;
      const baseKey = makeKey(productId, sizeIndex, note);
      const key = ingredientesPorPizza ? JSON.stringify([productId, sizeIndex, note, ingredientesPorPizza]) : baseKey;
      const ex = state.find((i) => i.key === key);
      if (ex) return state.map((i) => (i.key === key ? { ...i, qty: Math.min(50, i.qty + a.qty) } : i));
      return [...state, { key, productId, sizeIndex, qty, note, ingredientesPorPizza }];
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
  storefront: Storefront;
  catalog: ReadonlyMap<string, StorefrontProduct>;
  checkout: boolean;
  items: CartItem[];
  count: number;
  subtotal: number;
  add: (productId: string, sizeIndex: number, qty: number, note?: string, ingredientesPorPizza?: string[][]) => void;
  changeQty: (key: string, delta: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  /** producto abierto en la ficha */
  productId: string | null;
  openProduct: (id: string) => void;
  closeProduct: () => void;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  fulfillment: Fulfillment;
  updateFulfillment: (update: Partial<Fulfillment>) => void;
  saveFulfillment: (value: Fulfillment) => void;
  /** último producto agregado (para el aviso) */
  lastAdded: { name: string; n: number } | null;
}

const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children, storefront, checkout }: { children: React.ReactNode; storefront: Storefront; checkout: boolean }) {
  const catalog = useMemo(() => new Map(storefront.products.map((p) => [p.id, p])), [storefront.products]);
  const operations = storefront.operations;
  const [items, dispatch] = useReducer(reducer, []);
  const [productId, setProductId] = useState<string | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [fulfillment, updateFulfillment] = useReducer(
    (current: Fulfillment, update: Partial<Fulfillment>) => ({ ...current, ...update }),
    { ...DEFAULT_FULFILLMENT, comuna: operations.comunas[0] },
  );
  const [lastAdded, setLastAdded] = useState<Store["lastAdded"]>(null);
  /** Solo se guarda después de un cambio hecho por el usuario (nunca el carrito vacío inicial). */
  const dirty = useRef(false);
  const act = useCallback((a: Action) => {
    dirty.current = true;
    dispatch(a);
  }, []);

  // Cargar carrito guardado (solo en el cliente, después de hidratar)
  useEffect(() => {
    updateFulfillment(readFulfillment(operations.comunas));
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartItem[];
        const valid = parsed.filter((i) => i && catalog.get(i.productId)?.tamanos[i.sizeIndex] && Number.isInteger(i.qty) && i.qty > 0 && i.qty <= 50);
        dispatch({ type: "hydrate", items: valid });
      }
    } catch {
      /* almacenamiento no disponible */
    }
  }, [catalog, operations.comunas]);

  useEffect(() => {
    if (!dirty.current) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* noop */
    }
  }, [items]);

  const saveFulfillment = useCallback((value: Fulfillment) => {
    const saved = { ...value, direccion: value.direccion.trim() };
    updateFulfillment(saved);
    try {
      localStorage.setItem(FULFILLMENT_KEY, JSON.stringify(saved));
    } catch {
      // El pedido aún puede usar la dirección en memoria.
    }
  }, []);

  const add = useCallback((pid: string, sizeIndex: number, qty: number, note = "", ingredientesPorPizza?: string[][]) => {
    const armado = ingredientesPorPizza?.map((pizza) => [...pizza].sort());
    act({ type: "add", productId: pid, sizeIndex, qty, note: note.trim(), ingredientesPorPizza: armado });
    const p = catalog.get(pid);
    if (p) setLastAdded((prev) => ({ name: p.nombre, n: (prev?.n ?? 0) + 1 }));
  }, [act, catalog]);

  const value = useMemo<Store>(
    () => ({
      storefront,
      catalog,
      checkout,
      items,
      count: items.reduce((s, i) => s + i.qty, 0),
      subtotal: items.reduce((s, i) => s + lineTotal(i, catalog, operations), 0),
      add,
      changeQty: (key, delta) => act({ type: "qty", key, delta }),
      remove: (key) => act({ type: "remove", key }),
      clear: () => act({ type: "clear" }),
      productId,
      openProduct: setProductId,
      closeProduct: () => setProductId(null),
      cartOpen,
      setCartOpen,
      fulfillment,
      updateFulfillment,
      saveFulfillment,
      lastAdded,
    }),
    [storefront, catalog, checkout, operations, items, add, act, productId, cartOpen, fulfillment, updateFulfillment, saveFulfillment, lastAdded],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useStore debe usarse dentro de <StoreProvider>");
  return ctx;
}
