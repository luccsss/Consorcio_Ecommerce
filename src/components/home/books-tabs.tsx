"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SectionHeader } from "@/components/section-header";
import { ProductCard } from "@/components/product/product-card";
import type { Product } from "@/types";

export function BooksTabs({ medicine, dental }: { medicine: Product[]; dental: Product[] }) {
  return (
    <section className="mx-auto mt-14 max-w-7xl px-4">
      <SectionHeader title="Libros destacados" href="/categoria/medicina" />
      <Tabs defaultValue="medicina">
        <TabsList className="mb-5 h-auto gap-1 rounded-full bg-secondary p-1">
          <TabsTrigger value="medicina" className="rounded-full px-5 py-2 data-active:bg-primary data-active:text-primary-foreground">Medicina</TabsTrigger>
          <TabsTrigger value="odontologia" className="rounded-full px-5 py-2 data-active:bg-primary data-active:text-primary-foreground">Odontología</TabsTrigger>
        </TabsList>
        {[
          ["medicina", medicine],
          ["odontologia", dental],
        ].map(([value, items]) => (
          <TabsContent key={value as string} value={value as string}>
            <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
              {(items as Product[]).slice(0, 4).map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
}
