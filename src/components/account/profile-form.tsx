"use client";

import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { demoUser } from "@/mocks/account";

export function ProfileForm() {
  return (
    <form
      className="grid max-w-2xl gap-4 sm:grid-cols-2"
      onSubmit={(e) => { e.preventDefault(); toast.success("Datos guardados (demo)"); }}
    >
      <div className="flex flex-col gap-1.5"><Label htmlFor="p-name">Nombres y apellidos</Label><Input id="p-name" defaultValue={demoUser.name} className="h-10" /></div>
      <div className="flex flex-col gap-1.5"><Label htmlFor="p-email">Correo</Label><Input id="p-email" type="email" defaultValue={demoUser.email} className="h-10" /></div>
      <div className="flex flex-col gap-1.5"><Label htmlFor="p-phone">Celular / WhatsApp</Label><Input id="p-phone" type="tel" defaultValue={demoUser.phone} className="h-10" /></div>
      <div className="flex flex-col gap-1.5"><Label htmlFor="p-ruc">RUC (opcional, para facturas)</Label><Input id="p-ruc" inputMode="numeric" maxLength={11} className="h-10" /></div>
      <div className="flex flex-col gap-1.5 sm:col-span-2"><Label htmlFor="p-rs">Razón social (opcional)</Label><Input id="p-rs" className="h-10" /></div>
      <div className="sm:col-span-2"><Button type="submit" size="lg" className="h-11 rounded-full px-8">Guardar cambios</Button></div>
    </form>
  );
}
