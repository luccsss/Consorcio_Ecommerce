import type { Currency } from "@/types";

/** Tipo de cambio MOCK (S/ por 1 US$). En producción lo define el admin manualmente. */
export const MOCK_EXCHANGE_RATE = 3.75;

export function convert(
  amount: number,
  from: Currency,
  to: Currency,
  rate = MOCK_EXCHANGE_RATE,
) {
  if (from === to) return amount;
  return from === "USD" ? amount * rate : amount / rate;
}

export function formatMoney(amount: number, currency: Currency) {
  const symbol = currency === "PEN" ? "S/" : "US$";
  return `${symbol} ${amount.toLocaleString("es-PE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}
