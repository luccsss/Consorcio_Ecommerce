import Link from "next/link";
import { StoreChrome } from "@/components/layout/store-chrome";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata = { title: "Página no encontrada — Consorcio Imperio Perú" };

export default function NotFound() {
  return (
    <StoreChrome>
      <div className="mx-auto grid max-w-3xl place-items-center px-4 py-24 text-center">
        <p className="text-8xl font-bold text-brand-sky">404</p>
        <h1 className="mt-2 text-4xl font-bold text-primary">No encontramos esta página</h1>
        <p className="mt-2 text-muted-foreground">Puede que el enlace haya cambiado o el producto ya no esté disponible.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/" className={cn(buttonVariants({ size: "lg" }), "h-11 rounded-full px-8")}>Ir al inicio</Link>
          <Link href="/tienda" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 rounded-full px-8")}>Ver la tienda</Link>
        </div>
      </div>
    </StoreChrome>
  );
}
