import { PageBreadcrumb } from "@/components/page-breadcrumb";

export function InfoPage({
  title,
  intro,
  children,
  wide = false,
}: {
  title: string;
  intro?: string;
  children: React.ReactNode;
  wide?: boolean;
}) {
  return (
    <>
      <section className="bg-secondary">
        <div className="mx-auto max-w-7xl px-4 py-8">
          <PageBreadcrumb items={[{ label: "Inicio", href: "/" }, { label: title }]} />
          <h1 className="mt-3 text-4xl font-bold text-primary md:text-5xl">{title}</h1>
          {intro ? <p className="mt-1 max-w-2xl text-sm text-muted-foreground">{intro}</p> : null}
        </div>
      </section>
      <div className={`mx-auto px-4 py-10 ${wide ? "max-w-7xl" : "max-w-3xl"}`}>{children}</div>
    </>
  );
}

export function Prose({ children }: { children: React.ReactNode }) {
  return (
    <div className="space-y-4 leading-relaxed [&_h2]:mt-8 [&_h2]:text-3xl [&_h2]:font-bold [&_h2]:text-primary [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-1.5">
      {children}
    </div>
  );
}

export function LegalDraftNotice() {
  return (
    <p className="rounded-xl border-2 border-dashed border-brand-sky bg-secondary p-4 text-sm">
      <strong>Borrador de diseño.</strong> Este texto es un marcador de posición y debe ser reemplazado por el texto legal oficial de Consorcio Imperio Perú S.A.C. antes de publicar el sitio.
    </p>
  );
}
