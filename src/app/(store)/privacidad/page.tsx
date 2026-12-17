import { InfoPage, LegalDraftNotice, Prose } from "@/components/info/info-page";

export const metadata = { title: "Política de privacidad — Consorcio Imperio Perú" };

export default function PrivacyPage() {
  return (
    <InfoPage title="Política de privacidad">
      <Prose>
        <LegalDraftNotice />
        <h2>Datos que recopilamos</h2>
        <p>Nombre, contacto, dirección de entrega o recojo y datos de comprobante (DNI/RUC) necesarios para procesar tu pedido.</p>
        <h2>Uso de los datos</h2>
        <p>Los usamos para gestionar pedidos, coordinar entregas y recojos, emitir comprobantes y atender consultas.</p>
        <h2>Pagos</h2>
        <p>Los datos de tarjeta los procesa Stripe; no se almacenan en nuestros servidores.</p>
        <h2>Tus derechos</h2>
        <p>Puedes solicitar acceso, rectificación o eliminación de tus datos escribiendo a consorcioimperioperu@gmail.com.</p>
      </Prose>
    </InfoPage>
  );
}
