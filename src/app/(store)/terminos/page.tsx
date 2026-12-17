import { InfoPage, LegalDraftNotice, Prose } from "@/components/info/info-page";

export const metadata = { title: "Términos y condiciones — Consorcio Imperio Perú" };

export default function TermsPage() {
  return (
    <InfoPage title="Términos y condiciones">
      <Prose>
        <LegalDraftNotice />
        <h2>1. Información general</h2>
        <p>Este sitio es operado por Consorcio Imperio Perú S.A.C. Al comprar aceptas estos términos.</p>
        <h2>2. Precios y monedas</h2>
        <p>Los precios se muestran en soles (S/) y dólares (US$) según el tipo de cambio vigente de la tienda.</p>
        <h2>3. Pagos</h2>
        <p>Los pagos con tarjeta se procesan mediante Stripe.</p>
        <h2>4. Entrega</h2>
        <p>Envío gratis en Lima Metropolitana y Callao. En provincias, recojo en un punto coordinado por WhatsApp.</p>
        <h2>5. Comprobantes</h2>
        <p>Emitimos boleta o factura según lo indicado en la compra.</p>
        <h2>6. Cambios y devoluciones</h2>
        <p>Por definir.</p>
      </Prose>
    </InfoPage>
  );
}
