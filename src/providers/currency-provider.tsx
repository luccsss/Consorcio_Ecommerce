"use client";

import * as React from "react";
import type { Currency } from "@/types";

interface CurrencyCtx {
  currency: Currency;
  setCurrency: (c: Currency) => void;
}

const Ctx = React.createContext<CurrencyCtx | null>(null);
const KEY = "currency";
const listeners = new Set<() => void>();

function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
}

function getSnapshot(): Currency {
  return localStorage.getItem(KEY) === "USD" ? "USD" : "PEN";
}

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  // El servidor siempre renderiza en soles; el cliente lee la preferencia guardada.
  const currency = React.useSyncExternalStore(subscribe, getSnapshot, () => "PEN" as Currency);

  const setCurrency = React.useCallback((c: Currency) => {
    localStorage.setItem(KEY, c);
    listeners.forEach((l) => l());
  }, []);

  return <Ctx.Provider value={{ currency, setCurrency }}>{children}</Ctx.Provider>;
}

export function useCurrency() {
  const ctx = React.useContext(Ctx);
  if (!ctx) throw new Error("useCurrency must be used inside CurrencyProvider");
  return ctx;
}
