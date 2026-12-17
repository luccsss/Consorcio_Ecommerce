import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { COMPANY, whatsappLink } from "@/lib/company";

const cols = [
  {
    title: "Tienda",
    links: [
      ["Medicina", "/categoria/medicina"],
      ["Odontología", "/categoria/odontologia"],
      ["Tecnología", "/categoria/tecnologia"],
      ["Publicidad", "/categoria/publicidad"],
      ["Combos", "/combos"],
      ["Ofertas", "/ofertas"],
    ],
  },
  {
    title: "Ayuda",
    links: [
      ["Envíos y recojo", "/envios"],
      ["Preguntas frecuentes", "/faq"],
      ["Contacto", "/contacto"],
      ["Seguimiento de pedido", "/cuenta/pedidos"],
    ],
  },
  {
    title: "Empresa",
    links: [
      ["Nosotros", "/nosotros"],
      ["Términos y condiciones", "/terminos"],
      ["Política de privacidad", "/privacidad"],
      ["Libro de reclamaciones", "/reclamaciones"],
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-20 bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="flex flex-col gap-4">
          <Image src="/logo-white.png" alt="Consorcio Imperio Perú S.A.C." width={1848} height={740} className="h-20 w-auto self-start" />
          <p className="max-w-sm text-sm text-primary-foreground/80">
            Libros de medicina y odontología, productos de publicidad y tecnología para tu consultorio, estudio y oficina.
          </p>
          <ul className="flex flex-col gap-2 text-sm">
            <li className="flex gap-2"><MapPin className="mt-0.5 size-4 shrink-0 text-brand-sky" aria-hidden />{COMPANY.address}</li>
            <li>
              <a href={`mailto:${COMPANY.email}`} className="flex gap-2 hover:underline"><Mail className="size-4 shrink-0 text-brand-sky" aria-hidden />{COMPANY.email}</a>
            </li>
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex gap-2 hover:underline"><MessageCircle className="size-4 shrink-0 text-brand-sky" aria-hidden />WhatsApp {COMPANY.whatsappDisplay}</a>
            </li>
          </ul>
        </div>

        {cols.map((c) => (
          <div key={c.title}>
            <h3 className="mb-4 text-lg font-semibold">{c.title}</h3>
            <ul className="flex flex-col gap-2.5 text-sm text-primary-foreground/80">
              {c.links.map(([label, href]) => (
                <li key={label}><Link href={href} className="hover:text-white hover:underline">{label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="text-lg font-semibold">Recibe novedades y ofertas</h3>
            <p className="text-sm text-primary-foreground/80">Nuevos libros, promociones y lanzamientos en tu correo.</p>
          </div>
          <form className="flex w-full max-w-md gap-2" action="#">
            <Input type="email" required placeholder="Tu correo electrónico" aria-label="Correo para recibir novedades" className="h-10 rounded-full border-white/30 bg-white/10 text-white placeholder:text-white/60" />
            <Button type="submit" variant="secondary" className="h-10 rounded-full bg-brand-sky px-5 text-black hover:bg-brand-ice">
              Suscribirme <ArrowRight />
            </Button>
          </form>
        </div>
      </div>

      <div className="border-t border-white/15">
        <p className="mx-auto max-w-7xl px-4 py-4 text-center text-xs text-primary-foreground/70">
          © 2026 {COMPANY.legalName} Todos los derechos reservados. · Pagos seguros con Stripe · Precios en soles (S/) y dólares (US$)
        </p>
      </div>
    </footer>
  );
}
