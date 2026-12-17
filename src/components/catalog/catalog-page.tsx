import { Suspense } from "react";
import { PageBreadcrumb } from "@/components/page-breadcrumb";
import { Skeleton } from "@/components/ui/skeleton";
import { CatalogView } from "./catalog-view";
import type { Category, Product } from "@/types";

export function CatalogPage({
  title,
  description,
  crumbs,
  products,
  categories,
}: {
  title: string;
  description?: string;
  crumbs: { label: string; href?: string }[];
  products: Product[];
  categories: Category[];
}) {
  return (
    <>
      <section className="bg-secondary">
        <div className="mx-auto max-w-7xl px-4 py-8">
          <PageBreadcrumb items={crumbs} />
          <h1 className="mt-3 text-4xl font-bold text-primary md:text-5xl">{title}</h1>
          {description ? <p className="mt-1 max-w-2xl text-sm text-muted-foreground">{description}</p> : null}
        </div>
      </section>
      <div className="mx-auto max-w-7xl px-4 py-8">
        <Suspense
          fallback={
            <div className="grid gap-8 lg:grid-cols-[17rem_1fr]">
              <Skeleton className="hidden h-96 rounded-2xl lg:block" />
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
                {Array.from({ length: 6 }, (_, i) => <Skeleton key={i} className="h-72 rounded-2xl" />)}
              </div>
            </div>
          }
        >
          <CatalogView products={products} categories={categories} />
        </Suspense>
      </div>
    </>
  );
}
