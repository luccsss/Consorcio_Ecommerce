"use client";

import * as React from "react";
import { Building2, Home, Plus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { demoAddresses, type DemoAddress } from "@/mocks/account";

export function Addresses() {
  const [list, setList] = React.useState<DemoAddress[]>(demoAddresses);
  const [adding, setAdding] = React.useState(false);

  return (
    <div className="flex flex-col gap-4">
      <ul className="grid gap-4 sm:grid-cols-2">
        {list.map((a) => (
          <li key={a.id} className="rounded-2xl border bg-card p-5">
            <p className="flex items-center gap-2 font-bold">
              {a.label === "Casa" ? <Home className="size-4 text-primary" aria-hidden /> : <Building2 className="size-4 text-primary" aria-hidden />} {a.label}
            </p>
            <p className="mt-2 text-sm">{a.line}</p>
            <p className="text-sm text-muted-foreground">{a.place}</p>
            {a.reference ? <p className="text-xs text-muted-foreground">Ref.: {a.reference}</p> : null}
            <div className="mt-3 flex gap-3 text-sm font-semibold">
              <button type="button" className="text-primary hover:underline" onClick={() => toast("Editar dirección (demo)")}>Editar</button>
              <button type="button" className="text-sale hover:underline" onClick={() => setList((l) => l.filter((x) => x.id !== a.id))}>Eliminar</button>
            </div>
          </li>
        ))}
      </ul>

      {adding ? (
        <form
          className="grid gap-4 rounded-2xl border bg-card p-5 sm:grid-cols-2"
          onSubmit={(e) => {
            e.preventDefault();
            const d = new FormData(e.currentTarget);
            setList((l) => [...l, { id: `ad${l.length + 3}`, label: d.get("label") === "Trabajo" ? "Trabajo" : "Casa", line: String(d.get("line")), place: String(d.get("place")), reference: String(d.get("ref") || "") }]);
            setAdding(false);
            toast.success("Dirección agregada (demo)");
          }}
        >
          <div className="flex flex-col gap-1.5"><Label htmlFor="a-label">Tipo</Label>
            <select id="a-label" name="label" className="h-10 rounded-lg border border-input bg-background px-3 text-sm"><option>Casa</option><option>Trabajo</option></select></div>
          <div className="flex flex-col gap-1.5"><Label htmlFor="a-line">Dirección</Label><Input id="a-line" name="line" required className="h-10" /></div>
          <div className="flex flex-col gap-1.5"><Label htmlFor="a-place">Distrito, provincia, departamento</Label><Input id="a-place" name="place" required className="h-10" /></div>
          <div className="flex flex-col gap-1.5"><Label htmlFor="a-ref">Referencia</Label><Input id="a-ref" name="ref" className="h-10" /></div>
          <div className="flex gap-2 sm:col-span-2">
            <Button type="submit" className="h-10 rounded-full px-6">Guardar</Button>
            <Button type="button" variant="ghost" className="h-10 rounded-full" onClick={() => setAdding(false)}>Cancelar</Button>
          </div>
        </form>
      ) : (
        <Button variant="outline" className="h-10 w-fit rounded-full" onClick={() => setAdding(true)}><Plus /> Agregar dirección</Button>
      )}
    </div>
  );
}
