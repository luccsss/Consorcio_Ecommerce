import { PageBreadcrumb } from "@/components/page-breadcrumb";
import { CartView } from "@/components/cart/cart-view";

export const metadata = { title: "Carrito — Consorcio Imperio Perú" };

export default function CartPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <PageBreadcrumb items={[{ label: "Inicio", href: "/" }, { label: "Carrito" }]} />
      <h1 className="mt-3 mb-6 text-4xl font-bold text-primary md:text-5xl">Tu carrito</h1>
      <CartView />
    </div>
  );
}
