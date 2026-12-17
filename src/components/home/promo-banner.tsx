import Link from "next/link";
import { ArrowRight, Laptop } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Countdown } from "./countdown";

export function PromoBanner() {
  return (
    <section className="mx-auto mt-14 max-w-7xl px-4">
      <div className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-r from-[#052f66] via-primary to-brand-sky p-8 text-white md:p-12">
        <Laptop className="absolute top-1/2 right-6 -z-10 hidden size-72 -translate-y-1/2 opacity-20 md:block" strokeWidth={0.75} aria-hidden />
        <h2 className="max-w-lg text-4xl leading-tight font-bold md:text-5xl">
          Hasta <span className="text-brand-ice">20% dscto.</span> en equipos de computación
        </h2>
        <p className="mt-2 max-w-md text-sm text-white/85">Laptops, monitores, teclados y almacenamiento seleccionados. Por tiempo limitado.</p>
        <div className="mt-6">
          <p className="mb-2 text-xs font-semibold tracking-wide uppercase text-white/80">La oferta termina en</p>
          <Countdown />
        </div>
        <Link href="/categoria/tecnologia" className={cn(buttonVariants(), "mt-7 h-11 rounded-full bg-white px-6 text-primary hover:bg-brand-ice")}>
          Aprovechar ofertas <ArrowRight />
        </Link>
      </div>
    </section>
  );
}
