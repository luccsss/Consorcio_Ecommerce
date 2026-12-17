import type { Product } from "@/types";
import { bookSheets } from "./book-sheets";

const baseProducts: Omit<Product, "sku" | "book">[] = [
  // ---------- Libros: medicina ----------
  { id: "b1", slug: "anatomia-de-gray", name: "Gray. Anatomía para estudiantes", subtitle: "Drake, Vogl, Mitchell · Elsevier · 5.ª ed.", rubro: "medicina", subcategory: "anatomia", brand: "Elsevier", price: 289, baseCurrency: "PEN", compareAtPrice: 340, stock: 12, isBestSeller: true, deal: { label: "-15%" } },
  { id: "b2", slug: "guyton-hall-fisiologia", name: "Guyton y Hall. Tratado de Fisiología Médica", subtitle: "Hall · Elsevier · 14.ª ed.", rubro: "medicina", subcategory: "medicina-general", brand: "Elsevier", price: 310, baseCurrency: "PEN", stock: 8, isBestSeller: true },
  { id: "b3", slug: "harrison-medicina-interna", name: "Harrison. Principios de Medicina Interna", subtitle: "Loscalzo et al. · McGraw-Hill · 21.ª ed.", rubro: "medicina", subcategory: "medicina-interna", brand: "McGraw-Hill", price: 89, baseCurrency: "USD", stock: 5, isBestSeller: true },
  { id: "b4", slug: "atlas-netter-anatomia", name: "Netter. Atlas de Anatomía Humana", subtitle: "Netter · Elsevier · 8.ª ed.", rubro: "medicina", subcategory: "anatomia", brand: "Elsevier", price: 265, baseCurrency: "PEN", stock: 15, isNew: true },
  { id: "b5", slug: "goodman-gilman-farmacologia", name: "Goodman & Gilman. Las Bases Farmacológicas", subtitle: "Brunton · McGraw-Hill · 13.ª ed.", rubro: "medicina", subcategory: "medicina-general", brand: "McGraw-Hill", price: 72, baseCurrency: "USD", stock: 6 },
  // ---------- Libros: odontología ----------
  { id: "b6", slug: "carranza-periodontologia", name: "Carranza. Periodontología Clínica", subtitle: "Newman et al. · Elsevier · 13.ª ed.", rubro: "odontologia", subcategory: "periodoncia", brand: "Elsevier", price: 345, baseCurrency: "PEN", stock: 9, isNew: true },
  { id: "b7", slug: "cohen-endodoncia", name: "Cohen. Vías de la Pulpa", subtitle: "Hargreaves · Elsevier · 12.ª ed.", rubro: "odontologia", subcategory: "endodoncia", brand: "Elsevier", price: 380, baseCurrency: "PEN", compareAtPrice: 420, stock: 4, deal: { label: "-10%" } },
  { id: "b8", slug: "graber-ortodoncia", name: "Graber. Ortodoncia: Principios y Técnicas Actuales", subtitle: "Graber · Elsevier · 6.ª ed.", rubro: "odontologia", subcategory: "ortodoncia-y-ortopedia-maxilar", brand: "Elsevier", price: 360, baseCurrency: "PEN", stock: 7, isBestSeller: true },
  { id: "b9", slug: "lindhe-periodontologia", name: "Lindhe. Periodontología Clínica e Implantología", subtitle: "Lang, Lindhe · Panamericana · 6.ª ed.", rubro: "odontologia", subcategory: "periodoncia", brand: "Panamericana", price: 95, baseCurrency: "USD", stock: 3, isNew: true },
  // ---------- Publicidad ----------
  { id: "a1", slug: "gigantografia-lona-frontlight", name: "Gigantografía en lona Frontlight", subtitle: "Desde 1 m² · Impresión alta resolución", rubro: "publicidad", subcategory: "gigantografias", brand: "Imperio Print", price: 28, baseCurrency: "PEN", stock: 999, saleMode: "BOTH", isBestSeller: true },
  { id: "a2", slug: "banner-roll-up-80x200", name: "Banner Roll-Up 80 × 200 cm", subtitle: "Incluye estructura de aluminio y bolso", rubro: "publicidad", subcategory: "gigantografias", brand: "Imperio Print", price: 135, baseCurrency: "PEN", compareAtPrice: 160, stock: 40, saleMode: "DIRECT", deal: { label: "-16%" } },
  { id: "a3", slug: "tarjetas-presentacion-millar", name: "Tarjetas de presentación (millar)", subtitle: "Couché 300 g · Laminado mate", rubro: "publicidad", subcategory: "imprenta", brand: "Imperio Print", price: 65, baseCurrency: "PEN", stock: 999, saleMode: "DIRECT", isBestSeller: true },
  { id: "a4", slug: "polos-personalizados", name: "Polos personalizados (mín. 12 u.)", subtitle: "Algodón Pima · Estampado full color", rubro: "publicidad", subcategory: "accesorios", brand: "Imperio Print", price: 24, baseCurrency: "PEN", stock: 999, saleMode: "QUOTE", isNew: true },
  { id: "a5", slug: "stand-publicitario-modular", name: "Stand publicitario modular 3 × 3 m", subtitle: "Diseño, impresión e instalación", rubro: "publicidad", subcategory: "accesorios", brand: "Imperio Print", price: 1450, baseCurrency: "PEN", stock: 999, saleMode: "QUOTE", isNew: true },
  // ---------- Computación ----------
  { id: "c1", slug: "laptop-aerobook-ultra-14", name: "Laptop AeroBook Ultra 14\"", subtitle: "Core i7 · 16 GB RAM · SSD 512 GB", rubro: "tecnologia", subcategory: "laptops", brand: "Dell", price: 899, baseCurrency: "USD", compareAtPrice: 1049, stock: 14, isBestSeller: true, deal: { label: "-14%" } },
  { id: "c2", slug: "monitor-27-ips-144hz", name: "Monitor 27\" IPS 144 Hz", subtitle: "QHD 2560×1440 · 1 ms · HDMI/DP", rubro: "tecnologia", subcategory: "monitores", brand: "LG", price: 289, baseCurrency: "USD", stock: 20, isNew: true },
  { id: "c3", slug: "teclado-mecanico-tkl", name: "Teclado mecánico TKL RGB", subtitle: "Switch red · Layout español", rubro: "tecnologia", subcategory: "teclados-y-mouse", brand: "Logitech", price: 219, baseCurrency: "PEN", compareAtPrice: 259, stock: 33, deal: { label: "-15%" } },
  { id: "c4", slug: "mouse-inalambrico-precision", name: "Mouse inalámbrico Precision", subtitle: "Sensor 8000 DPI · Bluetooth + 2.4 GHz", rubro: "tecnologia", subcategory: "teclados-y-mouse", brand: "Logitech", price: 79, baseCurrency: "PEN", stock: 60, isBestSeller: true },
  { id: "c5", slug: "pc-escritorio-ryzen-5", name: "PC de escritorio Ryzen 5 + 16 GB", subtitle: "SSD 1 TB · Windows 11 · Wi-Fi", rubro: "tecnologia", subcategory: "computadoras-de-escritorio", brand: "ASUS", price: 2290, baseCurrency: "PEN", stock: 9, isNew: true },
  { id: "c6", slug: "ssd-nvme-1tb", name: "SSD NVMe PCIe Gen4 1 TB", subtitle: "Lectura 7000 MB/s", rubro: "tecnologia", subcategory: "computadoras-de-escritorio", brand: "Samsung", price: 89, baseCurrency: "USD", compareAtPrice: 110, stock: 25, deal: { label: "-19%" } },
  { id: "c7", slug: "audifonos-gamer-71", name: "Audífonos con micrófono 7.1", subtitle: "USB · Almohadillas memory foam", rubro: "tecnologia", subcategory: "audifonos", brand: "Logitech", price: 189, baseCurrency: "PEN", stock: 18, isNew: true },
  // ---------- Combos ----------
  { id: "k1", slug: "combo-anatomia-gray-netter", name: "Combo Anatomía: Gray + Netter", subtitle: "Texto + atlas · Ahorra S/ 59", rubro: "medicina", subcategory: "anatomia", brand: "Elsevier", price: 495, baseCurrency: "PEN", compareAtPrice: 554, stock: 6, isCombo: true, comboItems: ["b1", "b4"], deal: { label: "-11%" } },
  { id: "k2", slug: "combo-periodoncia-carranza-lindhe", name: "Combo Periodoncia: Carranza + Lindhe", subtitle: "Dos referentes de periodoncia · Ahorra S/ 61", rubro: "odontologia", subcategory: "periodoncia", brand: "Elsevier / Panamericana", price: 640, baseCurrency: "PEN", compareAtPrice: 701.25, stock: 3, isCombo: true, comboItems: ["b6", "b9"], deal: { label: "-9%" }, isNew: true },
  { id: "k3", slug: "combo-oficina-laptop-mouse-teclado", name: "Combo Oficina: Laptop + Mouse + Teclado", subtitle: "Laptop 14\" i7 · Mouse inalámbrico · Teclado mecánico", rubro: "tecnologia", subcategory: "laptops", brand: "Dell / Logitech", price: 929, baseCurrency: "USD", compareAtPrice: 979, stock: 5, isCombo: true, comboItems: ["c1", "c4", "c3"], deal: { label: "-5%" } },
  { id: "k4", slug: "combo-consultorio-rollup-tarjetas", name: "Combo Consultorio: Roll-Up + Tarjetas", subtitle: "Banner 80 × 200 cm + millar de tarjetas", rubro: "publicidad", subcategory: "imprenta", brand: "Imperio Print", price: 185, baseCurrency: "PEN", compareAtPrice: 200, stock: 30, saleMode: "BOTH", isCombo: true, comboItems: ["a2", "a3"], deal: { label: "-8%" }, isNew: true },
];

const skuPrefix = { b: "LIB", a: "PUB", c: "TEC", k: "CMB" } as const;

/** SKU MOCK generado a partir del id. En producción lo registra el admin. */
export const products: Product[] = baseProducts.map((p) => ({
  ...p,
  sku: `${skuPrefix[p.id[0] as keyof typeof skuPrefix]}-${p.id.slice(1).padStart(4, "0")}`,
  book: bookSheets[p.id],
}));

export const getBy = (fn: (p: Product) => boolean | undefined) => products.filter((p) => !!fn(p));
export const deals = getBy((p) => !!p.deal).slice(0, 4);
export const newArrivals = getBy((p) => p.isNew);
export const bestSellers = getBy((p) => p.isBestSeller).slice(0, 4);
export const medicineBooks = getBy((p) => p.rubro === "medicina");
export const dentalBooks = getBy((p) => p.rubro === "odontologia");

export const getProductBySlug = (slug: string) => products.find((p) => p.slug === slug);

export const getRelated = (p: Product, limit = 4) => {
  const same = products.filter((x) => x.id !== p.id && x.subcategory === p.subcategory);
  const sameRubro = products.filter(
    (x) => x.id !== p.id && x.rubro === p.rubro && x.subcategory !== p.subcategory,
  );
  const others = products.filter((x) => x.id !== p.id && x.rubro !== p.rubro);
  return [...same, ...sameRubro, ...others].slice(0, limit);
};

export const getProductById = (id: string) => products.find((p) => p.id === id);

export const combos = getBy((p) => p.isCombo);
