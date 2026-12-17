"use client";

import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const selectClass = "h-10 w-full rounded-lg border border-input bg-background px-3 text-sm focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none";

export function ComplaintForm() {
  return (
    <form
      className="grid gap-4 sm:grid-cols-2"
      onSubmit={(e) => {
        e.preventDefault();
        toast.success("Hoja de reclamación registrada (demo)");
        e.currentTarget.reset();
      }}
    >
      <h2 className="text-3xl font-bold text-primary sm:col-span-2">1. Identificación del consumidor</h2>
      <div className="flex flex-col gap-1.5"><Label htmlFor="r-name">Nombres y apellidos</Label><Input id="r-name" required className="h-10" /></div>
      <div className="flex flex-col gap-1.5"><Label htmlFor="r-doc">DNI / CE</Label><Input id="r-doc" required inputMode="numeric" className="h-10" /></div>
      <div className="flex flex-col gap-1.5"><Label htmlFor="r-email">Correo</Label><Input id="r-email" type="email" required className="h-10" /></div>
      <div className="flex flex-col gap-1.5"><Label htmlFor="r-phone">Celular</Label><Input id="r-phone" type="tel" required className="h-10" /></div>
      <div className="flex flex-col gap-1.5 sm:col-span-2"><Label htmlFor="r-addr">Domicilio</Label><Input id="r-addr" required className="h-10" /></div>

      <h2 className="mt-4 text-3xl font-bold text-primary sm:col-span-2">2. Bien contratado</h2>
      <div className="flex flex-col gap-1.5"><Label htmlFor="r-kind">Tipo</Label><select id="r-kind" className={selectClass}><option>Producto</option><option>Servicio</option></select></div>
      <div className="flex flex-col gap-1.5"><Label htmlFor="r-order">N.º de pedido (si lo tienes)</Label><Input id="r-order" placeholder="CIP-123456" className="h-10" /></div>

      <h2 className="mt-4 text-3xl font-bold text-primary sm:col-span-2">3. Detalle</h2>
      <div className="flex flex-col gap-1.5"><Label htmlFor="r-type">Tipo de reclamación</Label><select id="r-type" className={selectClass}><option>Reclamo</option><option>Queja</option></select></div>
      <div className="flex flex-col gap-1.5 sm:col-span-2"><Label htmlFor="r-detail">Detalle</Label><Textarea id="r-detail" rows={5} required /></div>
      <div className="flex flex-col gap-1.5 sm:col-span-2"><Label htmlFor="r-req">Pedido del consumidor</Label><Textarea id="r-req" rows={3} required /></div>
      <div className="sm:col-span-2"><Button type="submit" size="lg" className="h-11 rounded-full px-8">Enviar hoja de reclamación</Button></div>
    </form>
  );
}
