import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CatalogPage } from "@/components/catalog/catalog-page";
import { getCategories, getCategory } from "@/mocks/categories";
import { products } from "@/mocks/products";

export function generateStaticParams() {
  return getCategories().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata(props: PageProps<"/categoria/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const cat = getCategory(slug);
  return { title: cat ? `${cat.name} — Consorcio Imperio Perú` : "Categoría" };
}

export default async function CategoryPage(props: PageProps<"/categoria/[slug]">) {
  const { slug } = await props.params;
  const category = getCategory(slug);
  if (!category) notFound();

  return (
    <CatalogPage
      title={category.name}
      description={category.description}
      crumbs={[{ label: "Inicio", href: "/" }, { label: category.name }]}
      products={products.filter((p) => p.rubro === category.slug)}
      categories={[category]}
    />
  );
}
