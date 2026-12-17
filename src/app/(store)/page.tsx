import { Benefits } from "@/components/home/benefits";
import { BooksTabs } from "@/components/home/books-tabs";
import { BrandsStrip } from "@/components/home/brands-strip";
import { HeroSlider } from "@/components/home/hero-slider";
import { NewArrivals } from "@/components/home/new-arrivals";
import { ProductGridSection } from "@/components/home/product-grid-section";
import { PromoBanner } from "@/components/home/promo-banner";
import { getActiveBanners } from "@/mocks/banners";
import { bestSellers, combos, dentalBooks, deals, medicineBooks, newArrivals } from "@/mocks/products";

export default function HomePage() {
  return (
    <>
      <HeroSlider banners={getActiveBanners()} />
      <Benefits />
      <ProductGridSection title="Ofertas del día" href="/ofertas" items={deals} tone="tinted" />
      <PromoBanner />
      <NewArrivals items={newArrivals} />
      <ProductGridSection title="Combos" href="/combos" items={combos} />
      <BooksTabs medicine={medicineBooks} dental={dentalBooks} />
      <ProductGridSection title="Más vendidos" href="/tienda?orden=vendidos" items={bestSellers} tone="tinted" />
      <BrandsStrip />
    </>
  );
}
