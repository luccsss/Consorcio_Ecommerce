import { getCategory, getSubcategoryName } from "@/mocks/categories";
import type { Product, ProductKind, SaleMode } from "@/types";

export function kindOf(p: Pick<Product, "rubro">): ProductKind {
  return getCategory(p.rubro)?.kind ?? "TECH";
}

const saleModeLabel: Record<SaleMode, string> = {
  DIRECT: "Compra directa",
  QUOTE: "Solo cotización",
  BOTH: "Compra directa o cotización",
};

/** Especificaciones MOCK derivadas del subtítulo. En producción vienen de la BD (BookDetail / TechSpec / AdOption). */
export function getSpecs(p: Product): [string, string][] {
  const parts = p.subtitle.split(" · ");
  const sub = getSubcategoryName(p.rubro, p.subcategory);
  const kind = kindOf(p);

  if (kind === "BOOK") {
    const b = p.book;
    return [
      ["Marca", p.brand],
      ["SKU", p.sku],
      ["Año de publicación", b ? String(b.year) : "—"],
      ["Número de páginas", b ? String(b.pages) : "—"],
      ["Número de tomos", b ? String(b.volumes) : "—"],
      ["Edición", b?.edition ?? "—"],
    ];
  }
  if (kind === "AD") {
    return [
      ["SKU", p.sku],
      ["Producción", p.brand],
      ["Modalidad", saleModeLabel[p.saleMode ?? "DIRECT"]],
      ...parts.map((x, i): [string, string] => [i === 0 ? "Características" : "", x]),
      ["Tiempo de producción", "2 a 5 días hábiles (referencial)"],
    ];
  }
  return [
    ["Marca", p.brand],
    ["SKU", p.sku],
    ["Categoría", sub],
    ...parts.map((x, i): [string, string] => [i === 0 ? "Características" : "", x]),
    ["Garantía", "12 meses (referencial)"],
  ];
}

export function getDescription(p: Product): string {
  const kind = kindOf(p);
  if (p.isCombo)
    return `${p.name}. Pack con precio especial: llevas todos los productos incluidos y ahorras frente a comprarlos por separado. Envío gratis en Lima Metropolitana y Callao; en provincias coordinamos tu punto de recojo por WhatsApp.`;
  if (kind === "BOOK")
    return `${p.name} es un texto de referencia en ${getSubcategoryName(p.rubro, p.subcategory).toLowerCase()}, ideal para estudiantes y profesionales de la salud. Edición original, nueva y en español. Envío gratis en Lima Metropolitana y Callao; en provincias coordinamos tu punto de recojo por WhatsApp.`;
  if (kind === "AD")
    return `${p.name}. Producción propia con acabados de calidad. Puedes comprarlo directo o solicitar una cotización a medida según tus cantidades, medidas y diseño. Nuestro equipo te acompaña desde el arte hasta la entrega.`;
  return `${p.name}. Equipo nuevo con garantía, ideal para trabajo, estudio y consultorio. Envío gratis en Lima Metropolitana y Callao; en provincias coordinamos tu punto de recojo por WhatsApp.`;
}
