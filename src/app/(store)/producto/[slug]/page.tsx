import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageBreadcrumb } from "@/components/page-breadcrumb";
import { ProductCard } from "@/components/product/product-card";
import { ProductGallery } from "@/components/product/product-gallery";
import { PurchaseBox } from "@/components/product/purchase-box";
import { QuoteForm } from "@/components/product/quote-form";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getCategory, getSubcategoryName } from "@/mocks/categories";
import { getProductById, getProductBySlug, getRelated, products } from "@/mocks/products";
import { getDescription, getSpecs, kindOf } from "@/lib/product-info";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/producto/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const p = getProductBySlug(slug);
  return { title: p ? `${p.name} — Consorcio Imperio Perú` : "Producto", description: p?.subtitle };
}

const tabClass = "rounded-full px-5 py-2 data-active:bg-primary data-active:text-primary-foreground";

export default async function ProductPage(props: PageProps<"/producto/[slug]">) {
  const { slug } = await props.params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const category = getCategory(product.rubro);
  const kind = kindOf(product);
  const isAd = kind === "AD";
  const specs = getSpecs(product);
  const related = getRelated(product);
  const showQuote = isAd && product.saleMode !== "DIRECT";

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <PageBreadcrumb
        items={[
          { label: "Inicio", href: "/" },
          { label: category?.name ?? "Categoría", href: `/categoria/${product.rubro}` },
          { label: getSubcategoryName(product.rubro, product.subcategory), href: `/categoria/${product.rubro}?sub=${product.subcategory}` },
          { label: product.name },
        ]}
      />

      <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:gap-12">
        <ProductGallery product={product} />

        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap gap-2">
            {product.deal ? <Badge className="bg-sale text-white">{product.deal.label}</Badge> : null}
            {product.isCombo ? <Badge className="bg-brand-sky text-black">Combo</Badge> : null}
            {product.isNew ? <Badge>Nuevo</Badge> : null}
            {product.isBestSeller ? <Badge variant="secondary">Más vendido</Badge> : null}
          </div>
          <p className="text-xs font-semibold tracking-wide text-brand-sky uppercase">{product.brand} · {getSubcategoryName(product.rubro, product.subcategory)}</p>
          <h1 className="text-4xl leading-tight font-bold md:text-5xl">{product.name}</h1>
          <p className="text-muted-foreground">{product.subtitle}</p>
          <p className="text-xs text-muted-foreground">SKU: {product.sku}</p>
          <PurchaseBox product={product} isAd={isAd} />
        </div>
      </div>

      {product.comboItems?.length ? (
        <section className="mt-12 rounded-3xl bg-secondary p-6" aria-labelledby="combo-incluye">
          <h2 id="combo-incluye" className="text-2xl font-bold text-primary">Este combo incluye</h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {product.comboItems.map((id) => {
              const item = getProductById(id);
              return item ? (
                <li key={id}>
                  <Link href={`/producto/${item.slug}`} className="block rounded-xl bg-white px-4 py-3 text-sm font-medium hover:text-primary">{item.name}</Link>
                </li>
              ) : null;
            })}
          </ul>
        </section>
      ) : null}

      <Tabs defaultValue="descripcion" className="mt-12">
        <TabsList className="mb-5 h-auto flex-wrap gap-1 rounded-full bg-secondary p-1">
          <TabsTrigger value="descripcion" className={tabClass}>Descripción</TabsTrigger>
          <TabsTrigger value="especificaciones" className={tabClass}>{kind === "BOOK" ? "Ficha técnica" : "Especificaciones"}</TabsTrigger>
          {product.book?.index.length ? <TabsTrigger value="indice" className={tabClass}>Índice</TabsTrigger> : null}
          <TabsTrigger value="envios" className={tabClass}>Envíos</TabsTrigger>
        </TabsList>
        <TabsContent value="descripcion"><p className="max-w-3xl leading-relaxed">{getDescription(product)}</p></TabsContent>
        <TabsContent value="especificaciones">
          <dl className="max-w-2xl divide-y rounded-2xl border">
            {specs.map(([k, v], i) => (
              <div key={`${k}-${i}`} className="grid grid-cols-[10rem_1fr] gap-4 px-4 py-3 text-sm even:bg-secondary/50">
                <dt className="font-semibold">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </TabsContent>
        {product.book?.index.length ? (
          <TabsContent value="indice">
            <ol className="max-w-2xl divide-y rounded-2xl border text-sm">
              {product.book.index.map((line) => (
                <li key={line} className="px-4 py-2.5 even:bg-secondary/50">{line}</li>
              ))}
            </ol>
          </TabsContent>
        ) : null}
        <TabsContent value="envios">
          <ul className="max-w-2xl list-disc space-y-2 pl-5 text-sm leading-relaxed">
            <li><strong>Lima Metropolitana y Callao:</strong> envío gratis a domicilio o a tu lugar de trabajo.</li>
            <li><strong>Provincias:</strong> no hay envío; recoges en un punto que coordinamos contigo por WhatsApp. Registra tu dirección para asignarte el centro más cercano.</li>
          </ul>
        </TabsContent>
      </Tabs>

      {showQuote ? <div className="mt-12"><QuoteForm productName={product.name} /></div> : null}

      <section className="mt-16">
        <h2 className="mb-6 text-3xl font-bold md:text-4xl">Productos relacionados</h2>
        <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
          {related.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </div>
  );
}
