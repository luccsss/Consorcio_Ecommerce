import { convert } from "@/lib/currency";
import type { Currency, Product } from "@/types";

export const PAGE_SIZE = 12;

export type SortKey = "relevancia" | "precio-asc" | "precio-desc" | "nuevos" | "vendidos";

export const sortOptions: { value: SortKey; label: string }[] = [
  { value: "relevancia", label: "Relevancia" },
  { value: "precio-asc", label: "Precio: menor a mayor" },
  { value: "precio-desc", label: "Precio: mayor a menor" },
  { value: "nuevos", label: "Novedades" },
  { value: "vendidos", label: "Más vendidos" },
];

export interface CatalogFilters {
  subs: string[];
  brands: string[];
  min?: number;
  max?: number;
  onlyDeals: boolean;
  inStock: boolean;
  q: string;
  sort: SortKey;
  page: number;
}

const list = (v: string | null) => (v ? v.split(",").filter(Boolean) : []);
const num = (v: string | null) => {
  if (!v) return undefined;
  const n = Number(v);
  return Number.isFinite(n) ? n : undefined;
};

export function parseFilters(sp: URLSearchParams): CatalogFilters {
  const sort = sp.get("orden") as SortKey | null;
  return {
    subs: list(sp.get("sub")),
    brands: list(sp.get("marca")),
    min: num(sp.get("min")),
    max: num(sp.get("max")),
    onlyDeals: sp.get("ofertas") === "1",
    inStock: sp.get("stock") === "1",
    q: (sp.get("q") ?? "").trim(),
    sort: sortOptions.some((o) => o.value === sort) ? (sort as SortKey) : "relevancia",
    page: Math.max(1, num(sp.get("pagina")) ?? 1),
  };
}

const norm = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export function priceIn(p: Product, currency: Currency) {
  return convert(p.price, p.baseCurrency, currency);
}

/** Aplica filtros; `skip` omite un grupo para calcular conteos de facetas. */
export function applyFilters(
  items: Product[],
  f: CatalogFilters,
  currency: Currency,
  skip?: "subs" | "brands",
) {
  const q = norm(f.q);
  return items.filter((p) => {
    if (skip !== "subs" && f.subs.length && !f.subs.includes(p.subcategory)) return false;
    if (skip !== "brands" && f.brands.length && !f.brands.includes(p.brand)) return false;
    const price = priceIn(p, currency);
    if (f.min !== undefined && price < f.min) return false;
    if (f.max !== undefined && price > f.max) return false;
    if (f.onlyDeals && !p.deal) return false;
    if (f.inStock && p.stock <= 0) return false;
    if (q && !norm(`${p.name} ${p.subtitle} ${p.brand}`).includes(q)) return false;
    return true;
  });
}

export function sortProducts(items: Product[], sort: SortKey, currency: Currency) {
  const arr = [...items];
  switch (sort) {
    case "precio-asc":
      return arr.sort((a, b) => priceIn(a, currency) - priceIn(b, currency));
    case "precio-desc":
      return arr.sort((a, b) => priceIn(b, currency) - priceIn(a, currency));
    case "nuevos":
      return arr.sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew));
    case "vendidos":
      return arr.sort((a, b) => Number(!!b.isBestSeller) - Number(!!a.isBestSeller));
    default:
      return arr;
  }
}
