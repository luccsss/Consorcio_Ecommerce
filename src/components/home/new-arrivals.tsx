import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { SectionHeader } from "@/components/section-header";
import { ProductCard } from "@/components/product/product-card";
import type { Product } from "@/types";

export function NewArrivals({ items }: { items: Product[] }) {
  return (
    <section className="mx-auto mt-14 max-w-7xl px-4">
      <SectionHeader title="Novedades" href="/tienda?orden=nuevos" />
      <Carousel opts={{ align: "start" }} className="px-0 md:px-12">
        <CarouselContent>
          {items.map((p) => (
            <CarouselItem key={p.id} className="basis-3/4 sm:basis-1/2 lg:basis-1/4">
              <ProductCard product={p} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden md:inline-flex" />
        <CarouselNext className="hidden md:inline-flex" />
      </Carousel>
    </section>
  );
}
