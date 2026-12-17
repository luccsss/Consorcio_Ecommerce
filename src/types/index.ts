export type Currency = "PEN" | "USD";
/** Slug de categoría principal. Las subcategorías son dinámicas (editables desde el admin). */
export type Rubro = "medicina" | "odontologia" | "tecnologia" | "publicidad";
/** Tipo de producto: define qué atributos y qué ficha usa. */
export type ProductKind = "BOOK" | "TECH" | "AD";
export type SaleMode = "DIRECT" | "QUOTE" | "BOTH";

export interface Subcategory {
  slug: string;
  name: string;
}

export interface Category {
  slug: Rubro;
  name: string;
  description: string;
  kind: ProductKind;
  subcategories: Subcategory[];
}

/** Ficha técnica propia de los libros (marca = `Product.brand`, SKU = `Product.sku`). */
export interface BookSheet {
  year: number;
  pages: number;
  volumes: number;
  edition: string;
  /** Índice: una línea por capítulo o sección */
  index: string[];
}

export interface Product {
  id: string;
  /** Código interno del producto */
  sku: string;
  /** Ficha técnica e índice (solo libros) */
  book?: BookSheet;
  slug: string;
  name: string;
  /** Autor/editorial, medidas o especificación corta */
  subtitle: string;
  rubro: Rubro;
  /** slug de la subcategoría */
  subcategory: string;
  brand: string;
  /** Precio en la moneda base con la que se registró el producto */
  price: number;
  baseCurrency: Currency;
  compareAtPrice?: number;
  stock: number;
  /** Solo publicidad */
  saleMode?: SaleMode;
  /** Combo: pack de varios productos (se marca desde el admin) */
  isCombo?: boolean;
  /** ids de los productos que incluye el combo */
  comboItems?: string[];
  isNew?: boolean;
  isBestSeller?: boolean;
  deal?: { label: string };
}

export interface Brand {
  name: string;
  kind: string;
}

/**
 * Banner del slider principal de la home. Lo administra el admin:
 * subir imagen (o armar un banner de texto), enlace, orden y activo/inactivo.
 */
export interface Banner {
  id: string;
  /** Ruta de la imagen. Si no hay, se muestra un banner de texto con degradado. */
  image?: string;
  alt: string;
  href: string;
  title?: string;
  subtitle?: string;
  cta?: string;
  order: number;
  active: boolean;
}
