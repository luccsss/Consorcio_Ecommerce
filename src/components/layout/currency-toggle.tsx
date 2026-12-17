"use client";

import { useCurrency } from "@/providers/currency-provider";
import { cn } from "@/lib/utils";
import type { Currency } from "@/types";

const options: { value: Currency; label: string }[] = [
  { value: "PEN", label: "S/" },
  { value: "USD", label: "US$" },
];

export function CurrencyToggle() {
  const { currency, setCurrency } = useCurrency();
  return (
    <div
      role="radiogroup"
      aria-label="Moneda"
      className="inline-flex rounded-full border bg-secondary p-0.5 text-xs font-semibold"
    >
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          aria-checked={currency === o.value}
          onClick={() => setCurrency(o.value)}
          className={cn(
            "rounded-full px-3 py-1 transition-colors focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
            currency === o.value
              ? "bg-primary text-primary-foreground"
              : "text-primary hover:bg-accent",
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
