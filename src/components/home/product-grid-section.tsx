import { SectionHeader } from "@/components/section-header";
import { ProductCard } from "@/components/product/product-card";
import type { Product } from "@/types";

export function ProductGridSection({
  title,
  href,
  items,
  tone = "plain",
}: {
  title: string;
  href?: string;
  items: Product[];
  tone?: "plain" | "tinted";
}) {
  return (
    <section className={tone === "tinted" ? "mt-14 bg-secondary/70 py-12" : "mt-14"}>
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeader title={title} href={href} />
        <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
