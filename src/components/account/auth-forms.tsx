"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const tab = "rounded-full px-6 py-2 data-active:bg-primary data-active:text-primary-foreground";

function F({ id, label, ...p }: React.ComponentProps<typeof Input> & { id: string; label: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} className="h-10" {...p} />
    </div>
  );
}

export function AuthForms() {
  const router = useRouter();
  const go = (msg: string) => (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(msg);
    router.push("/cuenta/pedidos");
  };

  return (
    <div className="mx-auto max-w-md rounded-3xl border bg-card p-6 shadow-sm">
      <Tabs defaultValue="login">
        <TabsList className="mb-5 grid h-auto w-full grid-cols-2 rounded-full bg-secondary p-1">
          <TabsTrigger value="login" className={tab}>Iniciar sesión</TabsTrigger>
          <TabsTrigger value="register" className={tab}>Crear cuenta</TabsTrigger>
        </TabsList>

        <TabsContent value="login">
          <form onSubmit={go("Sesión iniciada (demo)")} className="grid gap-4">
            <F id="l-email" label="Correo electrónico" type="email" required autoComplete="email" />
            <F id="l-pass" label="Contraseña" type="password" required autoComplete="current-password" />
            <Link href="#" className="text-sm font-semibold text-primary hover:underline">¿Olvidaste tu contraseña?</Link>
            <Button type="submit" size="lg" className="h-11 rounded-full">Ingresar</Button>
          </form>
        </TabsContent>

        <TabsContent value="register">
          <form onSubmit={go("Cuenta creada (demo)")} className="grid gap-4">
            <F id="r-name" label="Nombres y apellidos" required autoComplete="name" />
            <F id="r-email" label="Correo electrónico" type="email" required autoComplete="email" />
            <F id="r-phone" label="Celular / WhatsApp" type="tel" required autoComplete="tel-national" />
            <F id="r-pass" label="Contraseña" type="password" required minLength={8} autoComplete="new-password" />
            <p className="text-xs text-muted-foreground">Al crear tu cuenta aceptas los <Link href="/terminos" className="font-semibold text-primary underline">términos y condiciones</Link> y la <Link href="/privacidad" className="font-semibold text-primary underline">política de privacidad</Link>.</p>
            <Button type="submit" size="lg" className="h-11 rounded-full">Crear cuenta</Button>
          </form>
        </TabsContent>
      </Tabs>
      <p className="mt-4 text-center text-xs text-muted-foreground">Demo de diseño: aún no hay autenticación real.</p>
    </div>
  );
}
