"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { detailLines } from "@/lib/cart";
import { cn } from "@/lib/utils";
import { useCart } from "@/providers/cart-provider";
import { useCurrency } from "@/providers/currency-provider";
import { CartLineItem } from "./cart-line";
import { OrderSummary } from "./order-summary";

export function CartView() {
  const { lines, clear } = useCart();
  const { currency } = useCurrency();
  const detailed = detailLines(lines, currency);

  if (detailed.length === 0) {
    return (
      <div className="grid place-items-center rounded-3xl border border-dashed bg-secondary/50 px-6 py-20 text-center">
        <ShoppingCart className="size-14 text-brand-sky" aria-hidden />
        <h2 className="mt-4 text-3xl font-bold">Tu carrito está vacío</h2>
        <p className="mt-1 text-sm text-muted-foreground">Explora nuestras categorías y encuentra lo que necesitas.</p>
        <Link href="/tienda" className={cn(buttonVariants({ size: "lg" }), "mt-5 h-11 rounded-full px-8")}>Ir a la tienda</Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_24rem]">
      <section aria-label="Productos en el carrito">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">{detailed.length} producto(s)</p>
          <button type="button" onClick={clear} className="text-sm font-semibold text-primary hover:underline">Vaciar carrito</button>
        </div>
        <ul className="divide-y rounded-2xl border bg-card px-4">
          {detailed.map((l) => <CartLineItem key={l.product.id} line={l} />)}
        </ul>
        <Link href="/tienda" className="mt-4 inline-block text-sm font-semibold text-primary hover:underline">← Seguir comprando</Link>
      </section>

      <aside className="flex flex-col gap-4">
        <OrderSummary lines={detailed}>
          <form
            className="mt-4 flex gap-2"
            onSubmit={(e) => { e.preventDefault(); toast.error("Cupón no válido (demo)"); }}
          >
            <Input name="cupon" placeholder="Código de cupón" aria-label="Código de cupón" className="h-10" />
            <Button type="submit" variant="outline" className="h-10">Aplicar</Button>
          </form>
          <Link href="/checkout" className={cn(buttonVariants({ size: "lg" }), "mt-4 h-11 w-full rounded-full")}>Continuar con la compra</Link>
        </OrderSummary>
      </aside>
    </div>
  );
}
