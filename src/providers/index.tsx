"use client";

import { Toaster } from "@/components/ui/sonner";
import { CartProvider } from "./cart-provider";
import { CurrencyProvider } from "./currency-provider";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <CurrencyProvider>
      <CartProvider>
        {children}
        <Toaster position="top-right" />
      </CartProvider>
    </CurrencyProvider>
  );
}
