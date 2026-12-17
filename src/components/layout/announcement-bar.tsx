import { Phone, Truck } from "lucide-react";

export function AnnouncementBar() {
  return (
    <div className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-1 px-4 py-2 text-xs font-medium sm:flex-row sm:text-sm">
        <p className="flex items-center gap-2 text-center">
          <Truck className="size-4 shrink-0" aria-hidden />
          Envío gratis en Lima Metropolitana y Callao · Provincias: recojo coordinado por WhatsApp
        </p>
        <a
          href="tel:+51941558501"
          className="flex shrink-0 items-center gap-2 rounded-full px-3 py-0.5 font-semibold hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
        >
          <Phone className="size-4" aria-hidden />
          Pedidos al +51941558501
        </a>
      </div>
    </div>
  );
}
