import Image from "next/image";
import { InfoPage, Prose } from "@/components/info/info-page";

export const metadata = { title: "Nosotros — Consorcio Imperio Perú" };

export default function AboutPage() {
  return (
    <InfoPage title="Nosotros" intro="Conocimiento que impulsa grandes profesionales.">
      <Image src="/logo.png" alt="Consorcio Imperio Perú S.A.C." width={1848} height={740} className="mb-8 h-32 w-auto" />
      <Prose>
        <p>Somos <strong>Consorcio Imperio Perú S.A.C.</strong>, importadores y distribuidores de libros de medicina. Acompañamos a estudiantes y profesionales de la salud con textos de referencia de las mejores editoriales.</p>
        <p>Además de libros de medicina y odontología, ofrecemos productos de tecnología (computadoras, laptops, monitores, teclados, mouse y más) y productos de publicidad como gigantografías, imprenta y afiches.</p>
        <h2>Qué nos distingue</h2>
        <ul>
          <li>Libros originales de editoriales reconocidas.</li>
          <li>Envío gratis en Lima Metropolitana y Callao, y recojo coordinado en provincias.</li>
          <li>Atención directa por WhatsApp.</li>
          <li>Precios en soles y en dólares.</li>
        </ul>
      </Prose>
    </InfoPage>
  );
}
