"use client";

import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { ProductImage } from "@/components/product/product-image";
import { formatMoney } from "@/lib/currency";
import type { DetailedLine } from "@/lib/cart";
import { useCart } from "@/providers/cart-provider";
import { useCurrency } from "@/providers/currency-provider";

export function CartLineItem({ line, compact = false }: { line: DetailedLine; compact?: boolean }) {
  const { setQty, remove } = useCart();
  const { currency } = useCurrency();
  const { product, qty } = line;
  const isAd = product.rubro === "publicidad";
  const max = isAd ? 9999 : product.stock;

  return (
    <li className="flex gap-3 py-4">
      <Link href={`/producto/${product.slug}`} className={compact ? "w-20 shrink-0" : "w-24 shrink-0 sm:w-28"}>
        <ProductImage product={product} className="aspect-square rounded-xl" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <Link href={`/producto/${product.slug}`} className="line-clamp-2 text-sm font-semibold hover:text-primary">
          {product.name}
        </Link>
        <p className="text-xs text-muted-foreground">SKU: {product.sku} · {formatMoney(line.unit, currency)} c/u</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-1">
          <div className="inline-flex items-center rounded-full border" role="group" aria-label={`Cantidad de ${product.name}`}>
            <button type="button" aria-label="Disminuir cantidad" disabled={qty <= 1} onClick={() => setQty(product.id, qty - 1)} className="grid size-8 place-items-center rounded-full hover:bg-secondary disabled:opacity-40"><Minus className="size-3.5" /></button>
            <span className="w-8 text-center text-sm font-semibold tabular-nums">{qty}</span>
            <button type="button" aria-label="Aumentar cantidad" disabled={qty >= max} onClick={() => setQty(product.id, qty + 1)} className="grid size-8 place-items-center rounded-full hover:bg-secondary disabled:opacity-40"><Plus className="size-3.5" /></button>
          </div>
          <span className="font-bold text-primary">{formatMoney(line.total, currency)}</span>
          <button type="button" onClick={() => remove(product.id)} aria-label={`Quitar ${product.name}`} className="grid size-8 place-items-center rounded-full text-muted-foreground hover:bg-secondary hover:text-sale"><Trash2 className="size-4" /></button>
        </div>
      </div>
    </li>
  );
}
