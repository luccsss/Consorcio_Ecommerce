"use client";

import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function QuoteForm({ productName }: { productName: string }) {
  return (
    <section id="cotizar" className="scroll-mt-40 rounded-3xl bg-brand-ice p-6 md:p-8">
      <h2 className="text-3xl font-bold text-primary">Solicita tu cotización</h2>
      <p className="mt-1 text-sm text-black/75">Cuéntanos medidas, cantidades y diseño. Te respondemos por correo o WhatsApp.</p>
      <form
        className="mt-5 grid gap-4 sm:grid-cols-2"
        onSubmit={(e) => {
          e.preventDefault();
          toast.success("Solicitud enviada (demo)", { description: "En la versión final llegará a nuestro equipo." });
          e.currentTarget.reset();
        }}
      >
        <div className="flex flex-col gap-1.5"><Label htmlFor="q-name">Nombre</Label><Input id="q-name" required autoComplete="name" className="h-10 bg-white" /></div>
        <div className="flex flex-col gap-1.5"><Label htmlFor="q-phone">Celular / WhatsApp</Label><Input id="q-phone" type="tel" required autoComplete="tel" className="h-10 bg-white" /></div>
        <div className="flex flex-col gap-1.5"><Label htmlFor="q-email">Correo</Label><Input id="q-email" type="email" required autoComplete="email" className="h-10 bg-white" /></div>
        <div className="flex flex-col gap-1.5"><Label htmlFor="q-qty">Cantidad estimada</Label><Input id="q-qty" type="number" min={1} className="h-10 bg-white" /></div>
        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <Label htmlFor="q-detail">Detalles del proyecto</Label>
          <Textarea id="q-detail" rows={4} defaultValue={`Producto: ${productName}\n`} className="bg-white" />
        </div>
        <div className="sm:col-span-2"><Button type="submit" size="lg" className="h-11 rounded-full px-8">Enviar solicitud</Button></div>
      </form>
    </section>
  );
}
