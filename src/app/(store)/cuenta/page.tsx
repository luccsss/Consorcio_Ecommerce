import { PageBreadcrumb } from "@/components/page-breadcrumb";
import { AuthForms } from "@/components/account/auth-forms";

export const metadata = { title: "Mi cuenta — Consorcio Imperio Perú" };

export default function AccountPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <PageBreadcrumb items={[{ label: "Inicio", href: "/" }, { label: "Mi cuenta" }]} />
      <h1 className="mt-3 mb-8 text-4xl font-bold text-primary md:text-5xl">Mi cuenta</h1>
      <AuthForms />
    </div>
  );
}
