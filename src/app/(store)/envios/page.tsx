import Link from "next/link";
import { MapPin, MessageCircle, Truck } from "lucide-react";
import { InfoPage } from "@/components/info/info-page";
import { whatsappLink } from "@/lib/company";

export const metadata = { title: "Envíos y recojo — Consorcio Imperio Perú" };

export default function ShippingPage() {
  return (
    <InfoPage title="Envíos y recojo" intro="Cómo recibes tu pedido según dónde te encuentres.">
      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-3xl bg-secondary p-6">
          <Truck className="size-9 text-primary" aria-hidden />
          <h2 className="mt-3 text-3xl font-bold text-primary">Lima Metropolitana y Callao</h2>
          <p className="mt-2 text-sm leading-relaxed"><strong>Envío gratis</strong> a tu domicilio o a tu lugar de trabajo. Al comprar registras tu dirección (casa o trabajo) con una referencia, y te avisamos por WhatsApp y correo cuando salga tu pedido.</p>
        </section>
        <section className="rounded-3xl bg-brand-ice/60 p-6">
          <MapPin className="size-9 text-primary" aria-hidden />
          <h2 className="mt-3 text-3xl font-bold text-primary">Provincias</h2>
          <p className="mt-2 text-sm leading-relaxed">No realizamos envíos a domicilio. Recoges tu pedido en un <strong>punto de recojo</strong> que coordinamos contigo por WhatsApp. Igual debes registrar tu dirección: con ella asignamos internamente el punto más cercano. No tiene costo de envío.</p>
        </section>
      </div>

      <ol className="mt-10 space-y-4">
        {["Compra en la tienda y registra tu dirección.", "Si estás en provincia, te escribimos (o nos escribes) por WhatsApp para coordinar el punto de recojo.", "Recibes o recoges tu pedido y te enviamos tu boleta o factura por correo."].map((t, i) => (
          <li key={t} className="flex items-center gap-4 rounded-2xl border bg-card p-4">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary font-bold text-white">{i + 1}</span>
            <span>{t}</span>
          </li>
        ))}
      </ol>

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <a href={whatsappLink("Hola, tengo una consulta sobre envíos y recojo.")} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center gap-2 rounded-full bg-[#25D366] px-6 font-semibold text-white hover:bg-[#1fb857]">
          <MessageCircle className="size-5" /> Consultar por WhatsApp
        </a>
        <Link href="/faq" className="text-sm font-semibold text-primary hover:underline">Ver preguntas frecuentes →</Link>
      </div>
    </InfoPage>
  );
}
