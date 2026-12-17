"use client";

import * as React from "react";

export interface CartLine {
  productId: string;
  qty: number;
}

interface CartCtx {
  lines: CartLine[];
  count: number;
  add: (productId: string, qty?: number) => void;
  setQty: (productId: string, qty: number) => void;
  remove: (productId: string) => void;
  clear: () => void;
}

const KEY = "cart";
const EMPTY: CartLine[] = [];
const listeners = new Set<() => void>();
let cache: { raw: string | null; lines: CartLine[] } = { raw: "__init__", lines: EMPTY };

function parse(raw: string | null): CartLine[] {
  if (!raw) return EMPTY;
  try {
    const data = JSON.parse(raw);
    return Array.isArray(data) ? data : EMPTY;
  } catch {
    return EMPTY;
  }
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
}

/** Devuelve la misma referencia mientras el contenido guardado no cambie. */
function getSnapshot(): CartLine[] {
  const raw = localStorage.getItem(KEY);
  if (raw !== cache.raw) cache = { raw, lines: parse(raw) };
  return cache.lines;
}

function write(lines: CartLine[]) {
  localStorage.setItem(KEY, JSON.stringify(lines));
  listeners.forEach((l) => l());
}

const Ctx = React.createContext<CartCtx | null>(null);

/** Carrito solo en cliente (mock de Fase 1, sin backend); persiste en localStorage. */
export function CartProvider({ children }: { children: React.ReactNode }) {
  const lines = React.useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);

  const value = React.useMemo<CartCtx>(
    () => ({
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      add: (productId, qty = 1) => {
        const cur = getSnapshot();
        write(
          cur.some((l) => l.productId === productId)
            ? cur.map((l) => (l.productId === productId ? { ...l, qty: l.qty + qty } : l))
            : [...cur, { productId, qty }],
        );
      },
      setQty: (productId, qty) =>
        write(getSnapshot().map((l) => (l.productId === productId ? { ...l, qty: Math.max(1, qty) } : l))),
      remove: (productId) => write(getSnapshot().filter((l) => l.productId !== productId)),
      clear: () => write([]),
    }),
    [lines],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const ctx = React.useContext(Ctx);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
