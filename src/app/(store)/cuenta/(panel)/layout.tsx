import { PageBreadcrumb } from "@/components/page-breadcrumb";
import { AccountNav } from "@/components/account/account-nav";
import { demoUser } from "@/mocks/account";

export default function AccountPanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <PageBreadcrumb items={[{ label: "Inicio", href: "/" }, { label: "Mi cuenta" }]} />
      <h1 className="mt-3 mb-1 text-4xl font-bold text-primary md:text-5xl">Hola, {demoUser.name}</h1>
      <p className="mb-6 text-sm text-muted-foreground">{demoUser.email} · Datos de ejemplo</p>
      <div className="grid gap-8 lg:grid-cols-[15rem_1fr]">
        <AccountNav />
        <section>{children}</section>
      </div>
    </div>
  );
}
