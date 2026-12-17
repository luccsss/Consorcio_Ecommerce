import { CreditCard, MessageCircle, ShieldCheck, Truck } from "lucide-react";

const items = [
  { Icon: Truck, title: "Envío gratis en Lima y Callao", text: "A domicilio o a tu lugar de trabajo." },
  { Icon: MessageCircle, title: "Recojo en provincias", text: "Coordinamos tu punto de recojo por WhatsApp." },
  { Icon: CreditCard, title: "Pago seguro", text: "Tarjeta con Stripe, en soles o dólares." },
  { Icon: ShieldCheck, title: "Productos originales", text: "Editoriales y marcas autorizadas." },
];

export function Benefits() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-8">
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ Icon, title, text }) => (
          <li key={title} className="flex items-center gap-4 rounded-2xl bg-secondary p-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-primary text-white"><Icon className="size-5" aria-hidden /></span>
            <div>
              <p className="text-sm font-semibold">{title}</p>
              <p className="text-xs text-muted-foreground">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
