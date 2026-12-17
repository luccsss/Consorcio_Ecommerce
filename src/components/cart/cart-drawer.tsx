"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { Sheet, SheetClose, SheetContent, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { buttonVariants } from "@/components/ui/button";
import { detailLines, subtotalOf } from "@/lib/cart";
import { formatMoney } from "@/lib/currency";
import { cn } from "@/lib/utils";
import { useCart } from "@/providers/cart-provider";
import { useCurrency } from "@/providers/currency-provider";
import { CartLineItem } from "./cart-line";

export function CartDrawer() {
  const { lines, count } = useCart();
  const { currency } = useCurrency();
  const detailed = detailLines(lines, currency);

  return (
    <Sheet>
      <SheetTrigger
        aria-label={`Carrito, ${count} artículos`}
        className="relative grid size-10 place-items-center rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
      >
        <ShoppingCart className="size-5" />
        {count > 0 ? (
          <span className="absolute -top-1 -right-1 grid min-w-5 place-items-center rounded-full bg-sale px-1 text-[11px] font-bold text-white">{count}</span>
        ) : null}
      </SheetTrigger>
      <SheetContent side="right" className="w-[92vw] max-w-md">
        <SheetHeader><SheetTitle>Tu carrito ({count})</SheetTitle></SheetHeader>
        {detailed.length === 0 ? (
          <div className="grid flex-1 place-items-center px-6 text-center">
            <div>
              <ShoppingCart className="mx-auto size-12 text-brand-sky" aria-hidden />
              <p className="mt-3 font-semibold">Tu carrito está vacío</p>
              <p className="text-sm text-muted-foreground">Agrega libros, tecnología o productos de publicidad.</p>
              <SheetClose nativeButton={false} render={<Link href="/tienda" />} className={cn(buttonVariants(), "mt-4 rounded-full")}>Ir a la tienda</SheetClose>
            </div>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y overflow-y-auto px-4">
              {detailed.map((l) => <CartLineItem key={l.product.id} line={l} compact />)}
            </ul>
            <SheetFooter className="border-t">
              <div className="flex items-center justify-between text-base">
                <span>Subtotal</span>
                <strong className="text-primary">{formatMoney(subtotalOf(detailed), currency)}</strong>
              </div>
              <p className="text-xs text-muted-foreground">Envío gratis en Lima y Callao. Provincias: recojo coordinado por WhatsApp.</p>
              <SheetClose nativeButton={false} render={<Link href="/checkout" />} className={cn(buttonVariants({ size: "lg" }), "h-11 rounded-full")}>Finalizar compra</SheetClose>
              <SheetClose nativeButton={false} render={<Link href="/carrito" />} className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 rounded-full")}>Ver carrito</SheetClose>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
