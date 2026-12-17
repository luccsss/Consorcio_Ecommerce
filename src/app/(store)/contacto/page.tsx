import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/info/contact-form";
import { InfoPage } from "@/components/info/info-page";
import { COMPANY, whatsappLink } from "@/lib/company";

export const metadata = { title: "Contacto — Consorcio Imperio Perú" };

const items = [
  { Icon: MessageCircle, label: "WhatsApp", value: COMPANY.whatsappDisplay, href: whatsappLink() },
  { Icon: Phone, label: "Pedidos al", value: "+51941558501", href: "tel:+51941558501" },
  { Icon: Mail, label: "Correo", value: COMPANY.email, href: `mailto:${COMPANY.email}` },
  { Icon: MapPin, label: "Ubicación", value: COMPANY.address, href: undefined },
];

export default function ContactPage() {
  return (
    <InfoPage title="Contacto" intro="Escríbenos y te ayudamos con tu pedido." wide>
      <div className="grid gap-8 lg:grid-cols-2">
        <ul className="flex flex-col gap-3">
          {items.map(({ Icon, label, value, href }) => {
            const body = (
              <>
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-primary text-white"><Icon className="size-5" aria-hidden /></span>
                <span><span className="block text-xs text-muted-foreground">{label}</span><span className="font-semibold">{value}</span></span>
              </>
            );
            return (
              <li key={label}>
                {href ? (
                  <a href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="flex items-center gap-4 rounded-2xl bg-secondary p-4 hover:bg-accent">{body}</a>
                ) : (
                  <div className="flex items-center gap-4 rounded-2xl bg-secondary p-4">{body}</div>
                )}
              </li>
            );
          })}
        </ul>
        <ContactForm />
      </div>
    </InfoPage>
  );
}
