"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Heart, MapPin, Minus, MessageCircle, MessageSquareQuote, Plus, ShoppingCart, Truck } from "lucide-react";
import { toast } from "sonner";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { whatsappLink } from "@/lib/company";
import { useCart } from "@/providers/cart-provider";
import { Price } from "./price";
import type { Product } from "@/types";

const SIZES = ["1 × 1 m", "2 × 1 m", "3 × 2 m", "Medida personalizada"];

export function PurchaseBox({ product, isAd }: { product: Product; isAd: boolean }) {
  const { add } = useCart();
  const router = useRouter();
  const [qty, setQty] = React.useState(1);
  const [size, setSize] = React.useState(SIZES[0]);
  const mode = product.saleMode ?? "DIRECT";
  const canBuy = mode !== "QUOTE";
  const canQuote = mode !== "DIRECT";
  const showSizes = isAd && product.subcategory === "gigantografias";
  const outOfStock = product.stock <= 0;
  const lowStock = product.stock > 0 && product.stock <= 5;

  const addToCart = () => {
    add(product.id, qty);
    toast.success("Agregado al carrito", { description: `${qty} × ${product.name}` });
  };

  return (
    <div className="flex flex-col gap-5">
      <div>
        <Price amount={product.price} baseCurrency={product.baseCurrency} compareAt={product.compareAtPrice} size="lg" />
        {isAd && mode !== "DIRECT" ? <p className="mt-1 text-xs text-muted-foreground">Precio referencial: el precio final depende de medidas y cantidad.</p> : null}
        <p className={cn("mt-2 text-sm font-medium", outOfStock ? "text-sale" : lowStock ? "text-amber-600" : "text-success")}>
          {outOfStock ? "Agotado" : lowStock ? `¡Últimas ${product.stock} unidades!` : isAd ? "Producción bajo pedido" : "Disponible"}
        </p>
      </div>

      {showSizes ? (
        <fieldset>
          <legend className="mb-2 text-sm font-semibold">Medida</legend>
          <div className="flex flex-wrap gap-2">
            {SIZES.map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={size === s}
                onClick={() => setSize(s)}
                className={cn("rounded-full border px-4 py-1.5 text-sm transition", size === s ? "border-primary bg-primary text-primary-foreground" : "hover:border-brand-sky")}
              >
                {s}
              </button>
            ))}
          </div>
        </fieldset>
      ) : null}

      {isAd ? (
        <div>
          <Label htmlFor="arte" className="mb-2 text-sm font-semibold">Adjunta tu arte (opcional)</Label>
          <Input id="arte" type="file" accept=".pdf,.png,.jpg,.jpeg,.ai,.psd" className="h-auto py-1.5" />
          <p className="mt-1 text-xs text-muted-foreground">PDF, JPG, PNG, AI o PSD. También puedes enviarlo luego por WhatsApp.</p>
        </div>
      ) : null}

      {canBuy ? (
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center rounded-full border" role="group" aria-label="Cantidad">
            <button type="button" aria-label="Disminuir cantidad" disabled={qty <= 1} onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid size-10 place-items-center rounded-full hover:bg-secondary disabled:opacity-40"><Minus className="size-4" /></button>
            <span className="w-10 text-center font-semibold tabular-nums" aria-live="polite">{qty}</span>
            <button type="button" aria-label="Aumentar cantidad" disabled={!isAd && qty >= product.stock} onClick={() => setQty((q) => q + 1)} className="grid size-10 place-items-center rounded-full hover:bg-secondary disabled:opacity-40"><Plus className="size-4" /></button>
          </div>
          <Button size="lg" className="h-10 flex-1 rounded-full px-6" disabled={outOfStock} onClick={addToCart}>
            <ShoppingCart /> Agregar al carrito
          </Button>
        </div>
      ) : null}

      <div className="flex flex-wrap gap-3">
        {canBuy ? (
          <Button variant="outline" size="lg" className="h-10 rounded-full px-6" disabled={outOfStock} onClick={() => { add(product.id, qty); router.push("/carrito"); }}>
            Comprar ahora
          </Button>
        ) : null}
        {canQuote ? (
          <Link href="#cotizar" className={cn(buttonVariants({ variant: canBuy ? "outline" : "default", size: "lg" }), "h-10 rounded-full px-6")}>
            <MessageSquareQuote /> Solicitar cotización
          </Link>
        ) : null}
        <Button variant="ghost" size="lg" className="h-10 rounded-full" onClick={() => toast("Agregado a favoritos")}>
          <Heart /> Favoritos
        </Button>
      </div>

      <ul className="flex flex-col gap-3 rounded-2xl bg-secondary p-4 text-sm">
        <li className="flex gap-3"><Truck className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden /><span><strong>Envío gratis</strong> en Lima Metropolitana y Callao, a domicilio o a tu lugar de trabajo.</span></li>
        <li className="flex gap-3"><MapPin className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden /><span><strong>Provincias:</strong> recojo en un punto que coordinamos contigo por WhatsApp.</span></li>
        <li>
          <a href={whatsappLink(`Hola, tengo una consulta sobre: ${product.name}`)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold text-primary hover:underline">
            <MessageCircle className="size-4" /> Consultar por WhatsApp
          </a>
        </li>
      </ul>
    </div>
  );
}
