import { convert } from "@/lib/currency";
import { getProductById } from "@/mocks/products";
import type { CartLine } from "@/providers/cart-provider";
import type { Currency, Product } from "@/types";

export interface DetailedLine {
  product: Product;
  qty: number;
  /** Precio unitario en la moneda elegida */
  unit: number;
  total: number;
}

export function detailLines(lines: CartLine[], currency: Currency): DetailedLine[] {
  return lines.flatMap((l) => {
    const product = getProductById(l.productId);
    if (!product) return [];
    const unit = convert(product.price, product.baseCurrency, currency);
    return [{ product, qty: l.qty, unit, total: unit * l.qty }];
  });
}

export const subtotalOf = (d: DetailedLine[]) => d.reduce((n, l) => n + l.total, 0);
