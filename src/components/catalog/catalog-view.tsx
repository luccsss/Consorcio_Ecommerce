"use client";

import * as React from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { SearchX, SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetFooter, SheetClose } from "@/components/ui/sheet";
import { ProductCard } from "@/components/product/product-card";
import { PAGE_SIZE, applyFilters, parseFilters, sortOptions, sortProducts, type CatalogFilters } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { useCurrency } from "@/providers/currency-provider";
import type { Category, Product } from "@/types";

type Update = (patch: Record<string, string | null>) => void;

interface FacetProps {
  groups: { name: string; subs: { slug: string; name: string; count: number }[] }[];
  brands: { name: string; count: number }[];
  filters: CatalogFilters;
  update: Update;
  symbol: string;
}

function FilterPanel({ groups, brands, filters, update, symbol }: FacetProps) {
  const toggle = (key: "sub" | "marca", current: string[], value: string) => {
    const next = current.includes(value) ? current.filter((v) => v !== value) : [...current, value];
    update({ [key]: next.length ? next.join(",") : null });
  };

  return (
    <div className="flex flex-col gap-5">
      {groups.length > 0 ? (
        <fieldset>
          <legend className="mb-2 text-sm font-semibold">Subcategoría</legend>
          <div className="flex max-h-72 flex-col gap-3 overflow-y-auto pr-1">
            {groups.map((g) => (
              <div key={g.name}>
                {groups.length > 1 ? <p className="mb-1 text-xs font-semibold tracking-wide text-brand-sky uppercase">{g.name}</p> : null}
                <ul className="flex flex-col gap-1.5">
                  {g.subs.map((s) => (
                    <li key={s.slug}>
                      <Label className="flex cursor-pointer items-center gap-2 text-sm font-normal">
                        <Checkbox checked={filters.subs.includes(s.slug)} onCheckedChange={() => toggle("sub", filters.subs, s.slug)} />
                        <span className="flex-1">{s.name}</span>
                        <span className="text-xs text-muted-foreground">{s.count}</span>
                      </Label>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </fieldset>
      ) : null}

      <Separator />

      <fieldset>
        <legend className="mb-2 text-sm font-semibold">Marca / Editorial</legend>
        <ul className="flex max-h-56 flex-col gap-1.5 overflow-y-auto pr-1">
          {brands.map((b) => (
            <li key={b.name}>
              <Label className="flex cursor-pointer items-center gap-2 text-sm font-normal">
                <Checkbox checked={filters.brands.includes(b.name)} onCheckedChange={() => toggle("marca", filters.brands, b.name)} />
                <span className="flex-1">{b.name}</span>
                <span className="text-xs text-muted-foreground">{b.count}</span>
              </Label>
            </li>
          ))}
        </ul>
      </fieldset>

      <Separator />

      <form
        key={`${filters.min ?? ""}-${filters.max ?? ""}`}
        onSubmit={(e) => {
          e.preventDefault();
          const d = new FormData(e.currentTarget);
          update({ min: String(d.get("min") ?? "") || null, max: String(d.get("max") ?? "") || null });
        }}
      >
        <p className="mb-2 text-sm font-semibold">Precio ({symbol})</p>
        <div className="flex items-center gap-2">
          <Input name="min" type="number" min={0} inputMode="numeric" placeholder="Mín." defaultValue={filters.min ?? ""} aria-label="Precio mínimo" className="h-9" />
          <span className="text-muted-foreground">–</span>
          <Input name="max" type="number" min={0} inputMode="numeric" placeholder="Máx." defaultValue={filters.max ?? ""} aria-label="Precio máximo" className="h-9" />
        </div>
        <Button type="submit" variant="outline" size="sm" className="mt-2 h-8 w-full">Aplicar</Button>
      </form>

      <Separator />

      <div className="flex flex-col gap-2">
        <Label className="flex cursor-pointer items-center gap-2 text-sm font-normal">
          <Checkbox checked={filters.onlyDeals} onCheckedChange={(v) => update({ ofertas: v ? "1" : null })} /> Solo ofertas
        </Label>
        <Label className="flex cursor-pointer items-center gap-2 text-sm font-normal">
          <Checkbox checked={filters.inStock} onCheckedChange={(v) => update({ stock: v ? "1" : null })} /> Con stock disponible
        </Label>
      </div>
    </div>
  );
}

export function CatalogView({ products, categories }: { products: Product[]; categories: Category[] }) {
  const sp = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const { currency } = useCurrency();
  const symbol = currency === "PEN" ? "S/" : "US$";

  const filters = React.useMemo(() => parseFilters(new URLSearchParams(sp.toString())), [sp]);

  const update: Update = React.useCallback(
    (patch) => {
      const next = new URLSearchParams(sp.toString());
      for (const [k, v] of Object.entries(patch)) {
        if (v === null || v === "") next.delete(k);
        else next.set(k, v);
      }
      if (!("pagina" in patch)) next.delete("pagina");
      const qs = next.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [sp, pathname, router],
  );

  // Facetas: cada grupo se cuenta aplicando los demás filtros
  const forSubs = applyFilters(products, filters, currency, "subs");
  const forBrands = applyFilters(products, filters, currency, "brands");

  const groups = categories
    .map((c) => ({
      name: c.name,
      subs: c.subcategories
        .map((s) => ({ ...s, count: forSubs.filter((p) => p.rubro === c.slug && p.subcategory === s.slug).length }))
        .filter((s) => s.count > 0 || filters.subs.includes(s.slug)),
    }))
    .filter((g) => g.subs.length > 0);

  const brandCounts = new Map<string, number>();
  for (const p of forBrands) brandCounts.set(p.brand, (brandCounts.get(p.brand) ?? 0) + 1);
  for (const b of filters.brands) if (!brandCounts.has(b)) brandCounts.set(b, 0);
  const brands = [...brandCounts].map(([name, count]) => ({ name, count })).sort((a, b) => a.name.localeCompare(b.name));

  const result = sortProducts(applyFilters(products, filters, currency), filters.sort, currency);
  const pages = Math.max(1, Math.ceil(result.length / PAGE_SIZE));
  const page = Math.min(filters.page, pages);
  const visible = result.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const nameOfSub = (slug: string) => categories.flatMap((c) => c.subcategories).find((s) => s.slug === slug)?.name ?? slug;
  const chips: { label: string; clear: () => void }[] = [
    ...filters.subs.map((s) => ({ label: nameOfSub(s), clear: () => update({ sub: filters.subs.filter((x) => x !== s).join(",") || null }) })),
    ...filters.brands.map((b) => ({ label: b, clear: () => update({ marca: filters.brands.filter((x) => x !== b).join(",") || null }) })),
    ...(filters.min !== undefined || filters.max !== undefined
      ? [{ label: `${symbol} ${filters.min ?? 0} – ${filters.max ?? "∞"}`, clear: () => update({ min: null, max: null }) }]
      : []),
    ...(filters.onlyDeals ? [{ label: "Ofertas", clear: () => update({ ofertas: null }) }] : []),
    ...(filters.inStock ? [{ label: "Con stock", clear: () => update({ stock: null }) }] : []),
    ...(filters.q ? [{ label: `“${filters.q}”`, clear: () => update({ q: null }) }] : []),
  ];
  const clearAll = () => router.replace(pathname, { scroll: false });

  const panel = <FilterPanel groups={groups} brands={brands} filters={filters} update={update} symbol={symbol} />;

  return (
    <div className="grid gap-8 lg:grid-cols-[17rem_1fr]">
      <aside className="hidden lg:block" aria-label="Filtros">
        <div className="sticky top-36 rounded-2xl border bg-card p-5">
          <h2 className="mb-4 text-xl font-bold">Filtros</h2>
          {panel}
        </div>
      </aside>

      <div>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground" aria-live="polite">
            {result.length === 0 ? "Sin resultados" : `Mostrando ${(page - 1) * PAGE_SIZE + 1}–${(page - 1) * PAGE_SIZE + visible.length} de ${result.length} productos`}
          </p>
          <div className="flex items-center gap-2">
            <Sheet>
              <SheetTrigger className="inline-flex h-9 items-center gap-2 rounded-full border bg-card px-4 text-sm font-medium hover:bg-secondary lg:hidden">
                <SlidersHorizontal className="size-4" /> Filtros{chips.length ? ` (${chips.length})` : ""}
              </SheetTrigger>
              <SheetContent side="left" className="w-[88vw] max-w-sm">
                <SheetHeader><SheetTitle>Filtros</SheetTitle></SheetHeader>
                <div className="flex-1 overflow-y-auto px-4">{panel}</div>
                <SheetFooter>
                  <SheetClose render={<Button className="w-full" />}>Ver {result.length} resultados</SheetClose>
                </SheetFooter>
              </SheetContent>
            </Sheet>
            <label className="flex items-center gap-2 text-sm">
              <span className="sr-only sm:not-sr-only text-muted-foreground">Ordenar por</span>
              <select
                value={filters.sort}
                onChange={(e) => update({ orden: e.target.value === "relevancia" ? null : e.target.value })}
                className="h-9 rounded-full border bg-card px-3 text-sm focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
              >
                {sortOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </label>
          </div>
        </div>

        {chips.length > 0 ? (
          <ul className="mb-4 flex flex-wrap items-center gap-2">
            {chips.map((c) => (
              <li key={c.label}>
                <button type="button" onClick={c.clear} className="inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground hover:bg-brand-sky/40">
                  {c.label} <X className="size-3" aria-label="Quitar filtro" />
                </button>
              </li>
            ))}
            <li><button type="button" onClick={clearAll} className="text-xs font-semibold text-primary hover:underline">Limpiar todo</button></li>
          </ul>
        ) : null}

        {visible.length === 0 ? (
          <div className="grid place-items-center rounded-2xl border border-dashed bg-secondary/50 px-6 py-16 text-center">
            <SearchX className="size-12 text-brand-sky" aria-hidden />
            <h3 className="mt-3 text-2xl font-bold">No encontramos productos</h3>
            <p className="mt-1 max-w-sm text-sm text-muted-foreground">Prueba quitando algún filtro o escríbenos por WhatsApp y te ayudamos a encontrarlo.</p>
            <Button className="mt-4 rounded-full" onClick={clearAll}>Limpiar filtros</Button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-3 xl:grid-cols-4">
            {visible.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        )}

        {pages > 1 ? (
          <nav aria-label="Paginación" className="mt-8 flex items-center justify-center gap-1">
            <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => update({ pagina: String(page - 1) })}>Anterior</Button>
            {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
              <Button key={n} size="sm" variant={n === page ? "default" : "outline"} aria-current={n === page ? "page" : undefined} className={cn("min-w-8")} onClick={() => update({ pagina: String(n) })}>{n}</Button>
            ))}
            <Button variant="outline" size="sm" disabled={page >= pages} onClick={() => update({ pagina: String(page + 1) })}>Siguiente</Button>
          </nav>
        ) : null}
      </div>
    </div>
  );
}
