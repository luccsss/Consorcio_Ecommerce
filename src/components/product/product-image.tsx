import { BookOpen, Monitor, Printer, Smile } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";

/** Placeholder visual hasta contar con fotos reales de producto. */
export function ProductImage({
  product,
  className,
}: {
  product: Pick<Product, "rubro" | "subcategory" | "name">;
  className?: string;
}) {
  const isBook = product.rubro === "medicina" || product.rubro === "odontologia";
  const Icon = isBook
    ? product.rubro === "odontologia"
      ? Smile
      : BookOpen
    : product.rubro === "publicidad"
      ? Printer
      : Monitor;

  const tone =
    isBook
      ? "from-primary/90 to-[#0a3a7a] text-white"
      : product.rubro === "publicidad"
        ? "from-brand-ice to-brand-sky/70 text-primary"
        : "from-secondary to-brand-ice text-primary";

  return (
    <div
      role="img"
      aria-label={product.name}
      className={cn(
        "relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br",
        tone,
        className,
      )}
    >
      <Icon className="size-1/4 opacity-90" strokeWidth={1.25} aria-hidden />
      <span className="pointer-events-none absolute -right-6 -bottom-6 size-24 rounded-full bg-white/15" />
    </div>
  );
}
