"use client";

import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ContactForm() {
  return (
    <form
      className="grid gap-4 rounded-3xl border bg-card p-6"
      onSubmit={(e) => {
        e.preventDefault();
        toast.success("Mensaje enviado (demo)", { description: "En la versión final llegará a nuestro correo." });
        e.currentTarget.reset();
      }}
    >
      <h2 className="text-3xl font-bold text-primary">Escríbenos</h2>
      <div className="flex flex-col gap-1.5"><Label htmlFor="c-name">Nombre</Label><Input id="c-name" required autoComplete="name" className="h-10" /></div>
      <div className="flex flex-col gap-1.5"><Label htmlFor="c-email">Correo</Label><Input id="c-email" type="email" required autoComplete="email" className="h-10" /></div>
      <div className="flex flex-col gap-1.5"><Label htmlFor="c-msg">Mensaje</Label><Textarea id="c-msg" rows={5} required /></div>
      <Button type="submit" size="lg" className="h-11 w-fit rounded-full px-8">Enviar mensaje</Button>
    </form>
  );
}
