"use client";

import { cn } from "@/lib/utils";
import { convert, formatMoney } from "@/lib/currency";
import { useCurrency } from "@/providers/currency-provider";
import type { Currency } from "@/types";

export function Price({
  amount,
  baseCurrency,
  compareAt,
  className,
  size = "md",
}: {
  amount: number;
  baseCurrency: Currency;
  compareAt?: number;
  className?: string;
  size?: "md" | "lg";
}) {
  const { currency } = useCurrency();
  const value = convert(amount, baseCurrency, currency);
  const old = compareAt ? convert(compareAt, baseCurrency, currency) : undefined;

  return (
    <span className={cn("inline-flex items-baseline gap-2", className)}>
      <span
        className={cn(
          "font-bold text-primary",
          size === "lg" ? "text-2xl" : "text-lg",
        )}
      >
        {formatMoney(value, currency)}
      </span>
      {old ? (
        <span className="text-sm text-muted-foreground line-through">
          {formatMoney(old, currency)}
        </span>
      ) : null}
    </span>
  );
}
