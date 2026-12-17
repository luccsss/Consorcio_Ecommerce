import { ProductCard } from "@/components/product/product-card";
import { products } from "@/mocks/products";

export const metadata = { title: "Favoritos — Consorcio Imperio Perú" };

export default function FavoritesPage() {
  // MOCK: los favoritos reales se guardarán por cliente en la Fase 3.
  return (
    <>
      <h2 className="mb-4 text-3xl font-bold">Favoritos</h2>
      <div className="grid grid-cols-2 gap-3 md:gap-4 xl:grid-cols-3">
        {products.slice(0, 3).map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </>
  );
}
