"use client";

import { MessageCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatMoney } from "@/lib/currency";
import { whatsappLink } from "@/lib/company";
import { demoOrders, statusLabel, type OrderStatus } from "@/mocks/account";

const tone: Record<OrderStatus, string> = {
  PAID: "bg-secondary text-primary",
  PICKUP_PENDING: "bg-amber-100 text-amber-900",
  SHIPPED: "bg-brand-ice text-primary",
  DELIVERED: "bg-green-100 text-green-900",
};

export function OrdersList() {
  return (
    <ul className="flex flex-col gap-4">
      {demoOrders.map((o) => (
        <li key={o.code} className="rounded-2xl border bg-card p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-lg font-bold">{o.code}</p>
              <p className="text-xs text-muted-foreground">{o.date} · {o.document} · {o.delivery}</p>
            </div>
            <Badge className={tone[o.status]}>{statusLabel[o.status]}</Badge>
          </div>
          <ul className="mt-3 space-y-1 text-sm text-muted-foreground">{o.items.map((i) => <li key={i}>{i}</li>)}</ul>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-3">
            <p className="font-bold text-primary">Total {formatMoney(o.total, o.currency)}</p>
            {o.status === "PICKUP_PENDING" ? (
              <a href={whatsappLink(`Hola, quiero coordinar el recojo de mi pedido N.º ${o.code}.`)} target="_blank" rel="noopener noreferrer" className="inline-flex h-9 items-center gap-2 rounded-full bg-[#25D366] px-4 text-sm font-semibold text-white hover:bg-[#1fb857]">
                <MessageCircle className="size-4" /> Coordinar recojo
              </a>
            ) : null}
          </div>
        </li>
      ))}
    </ul>
  );
}
