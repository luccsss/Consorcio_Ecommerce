import { CatalogPage } from "@/components/catalog/catalog-page";
import { getCategories } from "@/mocks/categories";
import { products } from "@/mocks/products";

export const metadata = { title: "Tienda — Consorcio Imperio Perú" };

export default function StorePage() {
  return (
    <CatalogPage
      title="Toda la tienda"
      description="Libros de medicina y odontología, tecnología y publicidad."
      crumbs={[{ label: "Inicio", href: "/" }, { label: "Tienda" }]}
      products={products}
      categories={getCategories()}
    />
  );
}
