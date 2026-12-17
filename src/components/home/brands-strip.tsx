import { brands } from "@/mocks/brands";

export function BrandsStrip() {
  return (
    <section className="mx-auto mt-16 max-w-7xl px-4 text-center">
      <h2 className="text-3xl font-bold md:text-4xl">Editoriales y marcas aliadas</h2>
      <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">Trabajamos con editoriales y fabricantes reconocidos para ofrecerte productos originales y garantía.</p>
      <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {brands.map((b) => (
          <li key={b.name} className="rounded-2xl border bg-card px-4 py-6">
            <p className="text-xl font-bold tracking-wide text-primary">{b.name}</p>
            <p className="text-xs text-muted-foreground">{b.kind}</p>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-muted-foreground">* Logos de marcas: pendientes de reemplazar por los oficiales.</p>
    </section>
  );
}
