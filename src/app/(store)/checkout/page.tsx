import { PageBreadcrumb } from "@/components/page-breadcrumb";
import { CheckoutFlow } from "@/components/checkout/checkout-flow";

export const metadata = { title: "Finalizar compra — Consorcio Imperio Perú" };

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <PageBreadcrumb items={[{ label: "Inicio", href: "/" }, { label: "Carrito", href: "/carrito" }, { label: "Finalizar compra" }]} />
      <h1 className="mt-3 mb-6 text-4xl font-bold text-primary md:text-5xl">Finalizar compra</h1>
      <CheckoutFlow />
    </div>
  );
}
