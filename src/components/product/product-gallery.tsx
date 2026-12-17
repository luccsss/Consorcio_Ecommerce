"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { ProductImage } from "./product-image";
import type { Product } from "@/types";

/** Galería con vistas placeholder; se reemplaza por las fotos reales del producto. */
export function ProductGallery({ product }: { product: Product }) {
  const [active, setActive] = React.useState(0);
  const views = ["Principal", "Detalle", "Contenido", "Empaque"];

  return (
    <div className="flex flex-col gap-3">
      <ProductImage product={product} className="aspect-square w-full rounded-3xl" />
      <p className="sr-only">Vista: {views[active]}</p>
      <ul className="grid grid-cols-4 gap-3">
        {views.map((v, i) => (
          <li key={v}>
            <button
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Ver imagen ${v}`}
              aria-pressed={active === i}
              className={cn(
                "w-full overflow-hidden rounded-xl border-2 transition focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
                active === i ? "border-primary" : "border-transparent hover:border-brand-sky",
              )}
            >
              <ProductImage product={product} className="aspect-square rounded-none" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
