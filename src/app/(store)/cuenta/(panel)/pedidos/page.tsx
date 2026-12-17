import { OrdersList } from "@/components/account/orders-list";

export const metadata = { title: "Mis pedidos — Consorcio Imperio Perú" };

export default function OrdersPage() {
  return (
    <>
      <h2 className="mb-4 text-3xl font-bold">Mis pedidos</h2>
      <OrdersList />
    </>
  );
}
