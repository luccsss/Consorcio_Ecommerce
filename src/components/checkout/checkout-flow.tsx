"use client";

import * as React from "react";
import Link from "next/link";
import { Building2, CheckCircle2, CreditCard, Home, Lock, MapPin, MessageCircle, ShieldCheck } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { OrderSummary, type DeliveryKind } from "@/components/cart/order-summary";
import { detailLines, subtotalOf, type DetailedLine } from "@/lib/cart";
import { formatMoney } from "@/lib/currency";
import { whatsappLink } from "@/lib/company";
import { CALLAO_DISTRICTS, DEPARTMENTS, LIMA_DISTRICTS, LIMA_PROVINCES, isFreeShippingZone } from "@/lib/peru";
import { cn } from "@/lib/utils";
import { useCart } from "@/providers/cart-provider";
import { useCurrency } from "@/providers/currency-provider";
import type { Currency } from "@/types";

const selectClass = "h-10 w-full rounded-lg border border-input bg-background px-3 text-sm focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none";
const steps = ["Tus datos", "Entrega", "Pago"];

interface Form {
  firstName: string; lastName: string; phone: string; email: string;
  docType: "BOLETA" | "FACTURA"; ruc: string; businessName: string;
  department: string; province: string; district: string; address: string; reference: string;
  addressLabel: "HOME" | "WORK";
  cardName: string;
}

const initial: Form = {
  firstName: "", lastName: "", phone: "", email: "",
  docType: "BOLETA", ruc: "", businessName: "",
  department: "Lima", province: "Lima", district: "", address: "", reference: "",
  addressLabel: "HOME", cardName: "",
};

interface Placed {
  order: string; total: number; currency: Currency; delivery: DeliveryKind;
  lines: DetailedLine[]; place: string; docType: Form["docType"];
}

function Field({ id, label, children, hint }: { id: string; label: string; children: React.ReactNode; hint?: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {hint ? <p className="text-xs text-muted-foreground">{hint}</p> : null}
    </div>
  );
}

function Stepper({ step }: { step: number }) {
  return (
    <ol className="mb-6 flex items-center gap-2" aria-label="Progreso de compra">
      {steps.map((s, i) => (
        <li key={s} className="flex flex-1 items-center gap-2" aria-current={i === step ? "step" : undefined}>
          <span className={cn("grid size-8 shrink-0 place-items-center rounded-full text-sm font-bold", i <= step ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground")}>
            {i < step ? "✓" : i + 1}
          </span>
          <span className={cn("hidden text-sm font-semibold sm:inline", i === step ? "text-foreground" : "text-muted-foreground")}>{s}</span>
          {i < steps.length - 1 ? <span className="h-px flex-1 bg-border" /> : null}
        </li>
      ))}
    </ol>
  );
}

export function CheckoutFlow() {
  const { lines, clear } = useCart();
  const { currency } = useCurrency();
  const [step, setStep] = React.useState(0);
  const [f, setF] = React.useState<Form>(initial);
  const [placed, setPlaced] = React.useState<Placed | null>(null);
  const detailed = detailLines(lines, currency);

  const set = <K extends keyof Form>(k: K, v: Form[K]) => setF((p) => ({ ...p, [k]: v }));
  const free = isFreeShippingZone(f.department, f.province);
  const delivery: DeliveryKind = step >= 1 ? (free ? "LIMA" : "PROVINCE") : null;

  const onDepartment = (d: string) =>
    setF((p) => ({
      ...p,
      department: d,
      province: d === "Callao" ? "Callao" : d === "Lima" ? "Lima" : "",
      district: "",
    }));

  if (placed) return <Confirmation placed={placed} />;

  if (detailed.length === 0) {
    return (
      <div className="grid place-items-center rounded-3xl border border-dashed bg-secondary/50 px-6 py-20 text-center">
        <h2 className="text-3xl font-bold">No hay productos para pagar</h2>
        <p className="mt-1 text-sm text-muted-foreground">Agrega productos a tu carrito para continuar.</p>
        <Link href="/tienda" className={cn(buttonVariants({ size: "lg" }), "mt-5 h-11 rounded-full px-8")}>Ir a la tienda</Link>
      </div>
    );
  }

  const next = (e: React.FormEvent) => { e.preventDefault(); setStep((s) => s + 1); window.scrollTo({ top: 0, behavior: "smooth" }); };

  const place = (e: React.FormEvent) => {
    e.preventDefault();
    // DEMO: aquí irá la confirmación del pago con Stripe + creación de la orden (Fase 3).
    setPlaced({
      order: `CIP-${100000 + (crypto.getRandomValues(new Uint32Array(1))[0] % 900000)}`,
      total: subtotalOf(detailed), currency, delivery: free ? "LIMA" : "PROVINCE",
      lines: detailed, docType: f.docType,
      place: [f.district, f.province, f.department].filter(Boolean).join(", "),
    });
    clear();
    window.scrollTo({ top: 0 });
  };

  const districts = f.department === "Callao" ? CALLAO_DISTRICTS : f.province === "Lima" && f.department === "Lima" ? LIMA_DISTRICTS : null;

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_24rem]">
      <div>
        <Stepper step={step} />

        {step === 0 ? (
          <form onSubmit={next} className="flex flex-col gap-6">
            <section className="grid gap-4 rounded-2xl border bg-card p-5 sm:grid-cols-2">
              <h2 className="text-2xl font-bold sm:col-span-2">Datos de contacto</h2>
              <Field id="fn" label="Nombres"><Input id="fn" required autoComplete="given-name" value={f.firstName} onChange={(e) => set("firstName", e.target.value)} className="h-10" /></Field>
              <Field id="ln" label="Apellidos"><Input id="ln" required autoComplete="family-name" value={f.lastName} onChange={(e) => set("lastName", e.target.value)} className="h-10" /></Field>
              <Field id="ph" label="Celular / WhatsApp" hint="Te contactaremos para coordinar la entrega o el recojo.">
                <Input id="ph" type="tel" required inputMode="numeric" pattern="9[0-9]{8}" title="9 dígitos, empieza con 9" autoComplete="tel-national" value={f.phone} onChange={(e) => set("phone", e.target.value)} className="h-10" />
              </Field>
              <Field id="em" label="Correo electrónico"><Input id="em" type="email" required autoComplete="email" value={f.email} onChange={(e) => set("email", e.target.value)} className="h-10" /></Field>
            </section>

            <fieldset className="rounded-2xl border bg-card p-5">
              <legend className="px-1 text-2xl font-bold">Comprobante de pago</legend>
              <div className="mt-2 grid gap-3 sm:grid-cols-2">
                {(["BOLETA", "FACTURA"] as const).map((t) => (
                  <label key={t} className={cn("flex cursor-pointer items-center gap-3 rounded-xl border-2 p-4 transition", f.docType === t ? "border-primary bg-secondary" : "hover:border-brand-sky")}>
                    <input type="radio" name="doc" value={t} checked={f.docType === t} onChange={() => set("docType", t)} className="size-4 accent-[#074B9F]" />
                    <span><strong className="block">{t === "BOLETA" ? "Boleta" : "Factura"}</strong><span className="text-xs text-muted-foreground">{t === "BOLETA" ? "Para personas naturales" : "Con RUC de tu empresa"}</span></span>
                  </label>
                ))}
              </div>
              {f.docType === "FACTURA" ? (
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <Field id="ruc" label="RUC"><Input id="ruc" required inputMode="numeric" pattern="(10|15|17|20)[0-9]{9}" title="RUC de 11 dígitos" maxLength={11} value={f.ruc} onChange={(e) => set("ruc", e.target.value.replace(/\D/g, ""))} className="h-10" /></Field>
                  <Field id="rs" label="Razón social"><Input id="rs" required value={f.businessName} onChange={(e) => set("businessName", e.target.value)} className="h-10" /></Field>
                </div>
              ) : null}
              <p className="mt-3 text-xs text-muted-foreground">El comprobante lo emitimos nosotros y te lo enviamos por correo.</p>
            </fieldset>

            <div className="flex justify-between">
              <Link href="/carrito" className={cn(buttonVariants({ variant: "ghost" }), "h-11 rounded-full")}>← Volver al carrito</Link>
              <Button type="submit" size="lg" className="h-11 rounded-full px-8">Continuar a entrega</Button>
            </div>
          </form>
        ) : null}

        {step === 1 ? (
          <form onSubmit={next} className="flex flex-col gap-6">
            <section className="grid gap-4 rounded-2xl border bg-card p-5 sm:grid-cols-2">
              <h2 className="text-2xl font-bold sm:col-span-2">Dirección</h2>
              <Field id="dep" label="Departamento">
                <select id="dep" required value={f.department} onChange={(e) => onDepartment(e.target.value)} className={selectClass}>
                  {DEPARTMENTS.map((d) => <option key={d}>{d}</option>)}
                </select>
              </Field>
              <Field id="prov" label="Provincia">
                {f.department === "Lima" ? (
                  <select id="prov" required value={f.province} onChange={(e) => setF((p) => ({ ...p, province: e.target.value, district: "" }))} className={selectClass}>
                    {LIMA_PROVINCES.map((d) => <option key={d}>{d}</option>)}
                  </select>
                ) : (
                  <Input id="prov" required readOnly={f.department === "Callao"} value={f.province} onChange={(e) => set("province", e.target.value)} className="h-10" />
                )}
              </Field>
              <Field id="dist" label="Distrito">
                {districts ? (
                  <select id="dist" required value={f.district} onChange={(e) => set("district", e.target.value)} className={selectClass}>
                    <option value="" disabled>Selecciona un distrito</option>
                    {districts.map((d) => <option key={d}>{d}</option>)}
                  </select>
                ) : (
                  <Input id="dist" required value={f.district} onChange={(e) => set("district", e.target.value)} className="h-10" />
                )}
              </Field>
              <Field id="addr" label="Dirección"><Input id="addr" required autoComplete="street-address" placeholder="Av. / Calle / Jr. y número" value={f.address} onChange={(e) => set("address", e.target.value)} className="h-10" /></Field>
              <div className="sm:col-span-2">
                <Field id="ref" label="Referencia (opcional)"><Textarea id="ref" rows={2} placeholder="Frente a…, piso, oficina, consultorio…" value={f.reference} onChange={(e) => set("reference", e.target.value)} /></Field>
              </div>
              <fieldset className="sm:col-span-2">
                <legend className="mb-2 text-sm font-medium">Esta dirección es mi…</legend>
                <div className="flex flex-wrap gap-3">
                  {([["HOME", "Casa / domicilio", Home], ["WORK", "Lugar de trabajo", Building2]] as const).map(([v, label, Icon]) => (
                    <label key={v} className={cn("flex cursor-pointer items-center gap-2 rounded-full border-2 px-4 py-2 text-sm font-medium", f.addressLabel === v ? "border-primary bg-secondary" : "hover:border-brand-sky")}>
                      <input type="radio" name="label" className="sr-only" checked={f.addressLabel === v} onChange={() => set("addressLabel", v)} />
                      <Icon className="size-4" aria-hidden /> {label}
                    </label>
                  ))}
                </div>
              </fieldset>
            </section>

            {free ? (
              <div className="flex gap-3 rounded-2xl bg-secondary p-4 text-sm" role="status">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-success" aria-hidden />
                <p><strong>Envío gratis</strong> a tu {f.addressLabel === "HOME" ? "domicilio" : "lugar de trabajo"} en Lima Metropolitana y Callao. Te avisaremos por WhatsApp cuando salga tu pedido.</p>
              </div>
            ) : (
              <div className="flex gap-3 rounded-2xl border-2 border-brand-sky bg-brand-ice/40 p-4 text-sm" role="status">
                <MapPin className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
                <p><strong>Recojo en punto de entrega.</strong> No realizamos envíos a esta zona. Con tu dirección asignaremos el punto de recojo más cercano y lo coordinaremos contigo por WhatsApp después de tu compra. No tiene costo de envío.</p>
              </div>
            )}

            <div className="flex justify-between">
              <Button type="button" variant="ghost" className="h-11 rounded-full" onClick={() => setStep(0)}>← Atrás</Button>
              <Button type="submit" size="lg" className="h-11 rounded-full px-8">Continuar al pago</Button>
            </div>
          </form>
        ) : null}

        {step === 2 ? (
          <form onSubmit={place} className="flex flex-col gap-6">
            <section className="rounded-2xl border bg-card p-5">
              <h2 className="flex items-center gap-2 text-2xl font-bold"><CreditCard className="size-6 text-primary" aria-hidden /> Pago con tarjeta</h2>
              <p className="mt-1 flex items-center gap-2 text-sm text-muted-foreground"><Lock className="size-4" aria-hidden /> Pago seguro procesado por Stripe. Se cobrará en {currency === "PEN" ? "soles (S/)" : "dólares (US$)"}.</p>
              <div className="mt-4 rounded-xl border-2 border-dashed border-brand-sky bg-secondary/60 p-4 text-sm">
                <p className="font-semibold">Vista previa de diseño</p>
                <p className="text-muted-foreground">En la versión final, aquí se mostrará el formulario seguro de Stripe (Payment Element). Los campos siguientes no capturan ni envían datos de tarjeta.</p>
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2"><Field id="cn" label="Nombre en la tarjeta"><Input id="cn" autoComplete="off" value={f.cardName} onChange={(e) => set("cardName", e.target.value)} className="h-10" /></Field></div>
                <div className="sm:col-span-2"><Field id="cnum" label="Número de tarjeta"><Input id="cnum" disabled placeholder="•••• •••• •••• ••••" className="h-10" /></Field></div>
                <Field id="cexp" label="Vencimiento"><Input id="cexp" disabled placeholder="MM / AA" className="h-10" /></Field>
                <Field id="ccvc" label="CVC"><Input id="ccvc" disabled placeholder="•••" className="h-10" /></Field>
              </div>
            </section>

            <div className="flex items-start gap-3 rounded-2xl bg-secondary p-4 text-sm">
              <ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
              <p>Al confirmar aceptas los <Link href="/terminos" className="font-semibold text-primary underline">términos y condiciones</Link>. Emitiremos tu {f.docType === "BOLETA" ? "boleta" : `factura (RUC ${f.ruc})`} y te la enviaremos a {f.email}.</p>
            </div>

            <div className="flex justify-between">
              <Button type="button" variant="ghost" className="h-11 rounded-full" onClick={() => setStep(1)}>← Atrás</Button>
              <Button type="submit" size="lg" className="h-11 rounded-full px-8">Pagar {formatMoney(subtotalOf(detailed), currency)}</Button>
            </div>
          </form>
        ) : null}
      </div>

      <aside>
        <div className="lg:sticky lg:top-36">
          <OrderSummary lines={detailed} delivery={delivery} showLines />
        </div>
      </aside>
    </div>
  );
}

function Confirmation({ placed }: { placed: Placed }) {
  const msg = `Hola, quiero coordinar el recojo de mi pedido N.º ${placed.order} (${placed.place}).`;
  return (
    <div className="mx-auto max-w-2xl rounded-3xl border bg-card p-8 text-center">
      <CheckCircle2 className="mx-auto size-16 text-success" aria-hidden />
      <h2 className="mt-3 text-4xl font-bold text-primary">¡Gracias por tu compra!</h2>
      <p className="mt-1 text-muted-foreground">Pedido <strong className="text-foreground">{placed.order}</strong> · Total {formatMoney(placed.total, placed.currency)}</p>
      <p className="mt-1 text-xs text-muted-foreground">(Demo de diseño: no se realizó ningún cobro.)</p>

      {placed.delivery === "LIMA" ? (
        <p className="mt-6 rounded-2xl bg-secondary p-4 text-sm">Enviaremos tu pedido <strong>gratis</strong> a {placed.place}. Te avisaremos por WhatsApp y correo.</p>
      ) : (
        <div className="mt-6 rounded-2xl border-2 border-brand-sky bg-brand-ice/40 p-5 text-sm">
          <p><strong>Último paso:</strong> coordina tu punto de recojo por WhatsApp. Ya tenemos tu dirección ({placed.place}) para asignarte el centro más cercano.</p>
          <a href={whatsappLink(msg)} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ size: "lg" }), "mt-4 h-11 rounded-full bg-[#25D366] px-6 text-white hover:bg-[#1fb857]")}>
            <MessageCircle /> Coordinar recojo por WhatsApp
          </a>
        </div>
      )}

      <p className="mt-4 text-sm text-muted-foreground">Emitiremos tu {placed.docType === "BOLETA" ? "boleta" : "factura"} y te la enviaremos por correo.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/tienda" className={cn(buttonVariants({ size: "lg" }), "h-11 rounded-full px-8")}>Seguir comprando</Link>
        <Link href="/" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 rounded-full px-8")}>Ir al inicio</Link>
      </div>
    </div>
  );
}
