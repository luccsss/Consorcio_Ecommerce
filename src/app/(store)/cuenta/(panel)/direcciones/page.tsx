import { Addresses } from "@/components/account/addresses";

export const metadata = { title: "Mis direcciones — Consorcio Imperio Perú" };

export default function AddressesPage() {
  return (
    <>
      <h2 className="mb-1 text-3xl font-bold">Direcciones</h2>
      <p className="mb-4 text-sm text-muted-foreground">Envío gratis en Lima y Callao. En provincias usamos tu dirección para asignarte el punto de recojo más cercano.</p>
      <Addresses />
    </>
  );
}
