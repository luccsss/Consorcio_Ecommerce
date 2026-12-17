"use client";

import Link from "next/link";
import { Heart, MessageSquareQuote, ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Price } from "./price";
import { ProductImage } from "./product-image";
import { useCart } from "@/providers/cart-provider";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";

const rubroLabel = { medicina: "Libro · Medicina", odontologia: "Libro · Odontología", tecnologia: "Tecnología", publicidad: "Publicidad" };

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const quoteOnly = product.saleMode === "QUOTE";
  const href = `/producto/${product.slug}`;

  return (
    <article className="group flex flex-col rounded-2xl border bg-card p-3 transition-shadow hover:shadow-lg hover:shadow-primary/10">
      <div className="relative">
        <Link href={href} aria-label={product.name}>
          <ProductImage product={product} />
        </Link>
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.deal ? (
            <Badge className="bg-sale text-white">{product.deal.label}</Badge>
          ) : null}
          {product.isCombo ? <Badge className="bg-brand-sky text-black">Combo</Badge> : null}
          {product.isNew ? <Badge>Nuevo</Badge> : null}
        </div>
        <button
          type="button"
          aria-label="Agregar a favoritos"
          className="absolute top-2 right-2 grid size-8 place-items-center rounded-full bg-white/90 text-primary shadow-sm transition hover:bg-white focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
        >
          <Heart className="size-4" />
        </button>
      </div>

      <div className="mt-3 flex flex-1 flex-col gap-1.5 px-1">
        <span className="text-[11px] font-semibold tracking-wide text-brand-sky uppercase">
          {rubroLabel[product.rubro]} · {product.brand}
        </span>
        <Link href={href} className="line-clamp-2 min-h-10 text-sm font-semibold hover:text-primary">
          {product.name}
        </Link>
        <p className="line-clamp-1 text-xs text-muted-foreground">{product.subtitle}</p>

        <div className="mt-auto flex items-end justify-between gap-2 pt-2">
          <div className="flex flex-col">
            {quoteOnly ? (
              <span className="text-xs text-muted-foreground">Desde</span>
            ) : null}
            <Price
              amount={product.price}
              baseCurrency={product.baseCurrency}
              compareAt={product.compareAtPrice}
            />
          </div>
        </div>

        <div className="mt-2 flex gap-2">
          {quoteOnly ? (
            <Link
              href={`${href}#cotizar`}
              className={cn(buttonVariants({ variant: "outline" }), "h-9 flex-1")}
            >
              <MessageSquareQuote /> Cotizar
            </Link>
          ) : (
            <Button
              className="h-9 flex-1"
              onClick={() => {
                add(product.id);
                toast.success("Agregado al carrito", { description: product.name });
              }}
            >
              <ShoppingCart /> Agregar
            </Button>
          )}
          {product.saleMode === "BOTH" ? (
            <Link
              href={`${href}#cotizar`}
              aria-label="Cotizar"
              className={cn(buttonVariants({ variant: "outline" }), "h-9 px-3")}
            >
              <MessageSquareQuote />
            </Link>
          ) : null}
        </div>
      </div>
    </article>
  );
}
