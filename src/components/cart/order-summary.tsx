"use client";

import { formatMoney } from "@/lib/currency";
import { subtotalOf, type DetailedLine } from "@/lib/cart";
import { useCurrency } from "@/providers/currency-provider";

export type DeliveryKind = "LIMA" | "PROVINCE" | null;

export function OrderSummary({
  lines,
  delivery = null,
  children,
  showLines = false,
}: {
  lines: DetailedLine[];
  delivery?: DeliveryKind;
  children?: React.ReactNode;
  showLines?: boolean;
}) {
  const { currency } = useCurrency();
  const subtotal = subtotalOf(lines);

  return (
    <div className="rounded-2xl border bg-card p-5">
      <h2 className="mb-4 text-2xl font-bold">Resumen del pedido</h2>
      {showLines ? (
        <ul className="mb-4 flex flex-col gap-2 border-b pb-4 text-sm">
          {lines.map((l) => (
            <li key={l.product.id} className="flex justify-between gap-3">
              <span className="line-clamp-2">{l.qty} × {l.product.name}</span>
              <span className="shrink-0 font-medium">{formatMoney(l.total, currency)}</span>
            </li>
          ))}
        </ul>
      ) : null}
      <dl className="flex flex-col gap-2 text-sm">
        <div className="flex justify-between"><dt>Subtotal</dt><dd className="font-medium">{formatMoney(subtotal, currency)}</dd></div>
        <div className="flex justify-between gap-4">
          <dt>Entrega</dt>
          <dd className="text-right font-medium text-success">
            {delivery === "LIMA" ? "Envío gratis" : delivery === "PROVINCE" ? "Recojo en punto coordinado (sin costo de envío)" : "Gratis en Lima y Callao"}
          </dd>
        </div>
        <div className="mt-2 flex justify-between border-t pt-3 text-lg">
          <dt className="font-bold">Total</dt>
          <dd className="font-bold text-primary">{formatMoney(subtotal, currency)}</dd>
        </div>
      </dl>
      <p className="mt-2 text-xs text-muted-foreground">Precios en {currency === "PEN" ? "soles (S/)" : "dólares (US$)"}. Puedes cambiar la moneda en el encabezado.</p>
      {children}
    </div>
  );
}
