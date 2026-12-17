import { CatalogPage } from "@/components/catalog/catalog-page";
import { getCategories } from "@/mocks/categories";
import { products } from "@/mocks/products";

export const metadata = { title: "Ofertas — Consorcio Imperio Perú" };

export default function DealsPage() {
  return (
    <CatalogPage
      title="Ofertas"
      description="Descuentos vigentes en libros, tecnología y publicidad."
      crumbs={[{ label: "Inicio", href: "/" }, { label: "Ofertas" }]}
      products={products.filter((p) => p.deal)}
      categories={getCategories()}
    />
  );
}
