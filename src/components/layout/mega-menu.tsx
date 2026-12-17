import Link from "next/link";
import { BookOpen, ChevronDown, Monitor, Printer, Smile } from "lucide-react";
import { getCategories } from "@/mocks/categories";

const icons = { medicina: BookOpen, odontologia: Smile, tecnologia: Monitor, publicidad: Printer };

/**
 * El panel de subcategorías se posiciona respecto al <header> (sticky) y ocupa
 * todo el ancho de la pantalla. Se abre con hover y con foco de teclado.
 */
export function MegaMenu() {
  const categories = getCategories();

  return (
    <nav aria-label="Categorías principales" className="hidden lg:block">
      <ul className="flex items-center gap-1">
        {categories.map((cat) => {
          const Icon = icons[cat.slug];
          return (
            <li key={cat.slug} className="group pb-2">
              <Link
                href={`/categoria/${cat.slug}`}
                className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-secondary hover:text-primary group-focus-within:bg-secondary"
              >
                <Icon className="size-4 text-brand-sky" aria-hidden />
                {cat.name}
                <ChevronDown className="size-3.5 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" aria-hidden />
              </Link>

              <div className="invisible absolute inset-x-0 top-full z-40 opacity-0 transition-opacity duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                <div className="max-h-[75vh] overflow-y-auto border-b bg-popover shadow-xl shadow-primary/10">
                  <div className="mx-auto max-w-7xl px-4 py-6">
                    <div className="mb-4 flex items-end justify-between gap-4 border-b pb-3">
                      <div>
                        <p className="text-2xl font-bold text-primary">{cat.name}</p>
                        <p className="text-sm text-muted-foreground">{cat.description}</p>
                      </div>
                      <Link href={`/categoria/${cat.slug}`} className="text-sm font-semibold text-primary hover:underline">
                        Ver todo en {cat.name} →
                      </Link>
                    </div>
                    <ul className="grid grid-cols-3 gap-x-6 gap-y-0.5 xl:grid-cols-5 2xl:grid-cols-6">
                      {cat.subcategories.map((s) => (
                        <li key={s.slug}>
                          <Link
                            href={`/categoria/${cat.slug}?sub=${s.slug}`}
                            className="block rounded-lg px-3 py-2 text-sm hover:bg-secondary hover:text-primary focus-visible:bg-secondary"
                          >
                            {s.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
        <li className="pb-2">
          <Link href="/combos" className="rounded-full px-4 py-2 text-sm font-semibold hover:bg-secondary hover:text-primary">
            Combos
          </Link>
        </li>
        <li className="pb-2">
          <Link href="/ofertas" className="rounded-full px-4 py-2 text-sm font-semibold text-sale hover:bg-secondary">
            Ofertas
          </Link>
        </li>
      </ul>
    </nav>
  );
}
