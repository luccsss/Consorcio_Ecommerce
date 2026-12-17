"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { getCategories } from "@/mocks/categories";
import { CurrencyToggle } from "./currency-toggle";

export function MobileNav() {
  const categories = getCategories();
  return (
    <Sheet>
      <SheetTrigger
        aria-label="Abrir menú"
        className="grid size-10 place-items-center rounded-full hover:bg-secondary lg:hidden"
      >
        <Menu className="size-5" />
      </SheetTrigger>
      <SheetContent side="left" className="w-[85vw] max-w-sm overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Menú</SheetTitle>
        </SheetHeader>
        <div className="px-4 pb-6">
          <Accordion>
            {categories.map((cat) => (
              <AccordionItem key={cat.slug} value={cat.slug}>
                <AccordionTrigger className="text-base font-semibold">{cat.name}</AccordionTrigger>
                <AccordionContent>
                  <ul className="flex flex-col">
                    {cat.subcategories.map((s) => (
                      <li key={s.slug}>
                        <SheetClose
                          nativeButton={false}
                          render={<Link href={`/categoria/${cat.slug}?sub=${s.slug}`} />}
                          className="block py-2 text-sm"
                        >
                          {s.name}
                        </SheetClose>
                      </li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <ul className="mt-4 flex flex-col gap-3 text-sm font-semibold">
            <li><Link href="/combos">Combos</Link></li>
            <li><Link href="/ofertas" className="text-sale">Ofertas</Link></li>
            <li><Link href="/cuenta">Mi cuenta</Link></li>
            <li><Link href="/contacto">Contacto</Link></li>
          </ul>
          <div className="mt-6 flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Moneda</span>
            <CurrencyToggle />
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
