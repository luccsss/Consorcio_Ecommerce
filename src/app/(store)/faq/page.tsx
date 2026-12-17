import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { InfoPage } from "@/components/info/info-page";

export const metadata = { title: "Preguntas frecuentes — Consorcio Imperio Perú" };

const faqs = [
  ["¿Hacen envíos a todo el Perú?", "Enviamos gratis a Lima Metropolitana y Callao, a tu domicilio o lugar de trabajo. En provincias no hay envío: recoges en un punto que coordinamos contigo por WhatsApp, y no tiene costo."],
  ["¿Cómo coordino el recojo si vivo en provincia?", "Al comprar registras tu dirección. Con ella asignamos el punto de recojo más cercano y te contactamos por WhatsApp (941 558 501). También puedes escribirnos tú."],
  ["¿Puedo pagar en soles o en dólares?", "Sí. Cambia la moneda con el selector S/ · US$ del encabezado. El tipo de cambio lo define la tienda."],
  ["¿Cómo se paga?", "Con tarjeta, mediante Stripe, una pasarela de pago segura. No guardamos los datos de tu tarjeta."],
  ["¿Emiten boleta y factura?", "Sí. En el checkout eliges boleta o factura; si es factura, indicas tu RUC y razón social. Te enviamos el comprobante por correo."],
  ["¿Los libros son originales y físicos?", "Sí, trabajamos con libros originales en formato físico. No vendemos versiones digitales."],
  ["¿Cómo cotizo un producto de publicidad?", "Entra al producto de publicidad y pulsa \"Cotizar\". Completa el formulario con medidas, cantidades y detalles; te respondemos por correo o WhatsApp. Algunos productos también se compran directo."],
  ["¿Qué son los combos?", "Son packs de varios productos con precio especial. En la página del combo ves todos los productos que incluye."],
  ["¿Cambios y devoluciones?", "Consúltanos por WhatsApp indicando tu número de pedido y revisamos tu caso. (Texto de política pendiente de definir.)"],
];

export default function FaqPage() {
  return (
    <InfoPage title="Preguntas frecuentes">
      <Accordion>
        {faqs.map(([q, a]) => (
          <AccordionItem key={q} value={q}>
            <AccordionTrigger className="text-base font-semibold">{q}</AccordionTrigger>
            <AccordionContent className="text-sm leading-relaxed">{a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </InfoPage>
  );
}
