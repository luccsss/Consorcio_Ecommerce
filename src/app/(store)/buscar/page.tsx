import { CatalogPage } from "@/components/catalog/catalog-page";
import { getCategories } from "@/mocks/categories";
import { products } from "@/mocks/products";

export const metadata = { title: "Buscar — Consorcio Imperio Perú" };

// El término (?q=) lo filtra CatalogView en el cliente (mock de Fase 1).
export default function SearchPage() {
  return (
    <CatalogPage
      title="Resultados de búsqueda"
      crumbs={[{ label: "Inicio", href: "/" }, { label: "Búsqueda" }]}
      products={products}
      categories={getCategories()}
    />
  );
}
