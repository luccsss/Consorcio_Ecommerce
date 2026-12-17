import { CatalogPage } from "@/components/catalog/catalog-page";
import { getCategories } from "@/mocks/categories";
import { combos } from "@/mocks/products";

export const metadata = { title: "Combos — Consorcio Imperio Perú" };

export default function CombosPage() {
  return (
    <CatalogPage
      title="Combos"
      description="Packs de libros, tecnología y publicidad con precio especial."
      crumbs={[{ label: "Inicio", href: "/" }, { label: "Combos" }]}
      products={combos}
      categories={getCategories()}
    />
  );
}
