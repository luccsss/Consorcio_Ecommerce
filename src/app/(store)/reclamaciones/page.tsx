import { ComplaintForm } from "@/components/info/complaint-form";
import { InfoPage, LegalDraftNotice } from "@/components/info/info-page";
import { COMPANY } from "@/lib/company";

export const metadata = { title: "Libro de reclamaciones — Consorcio Imperio Perú" };

export default function ComplaintsPage() {
  return (
    <InfoPage title="Libro de reclamaciones" intro={`${COMPANY.legalName} · ${COMPANY.address}`}>
      <div className="mb-6"><LegalDraftNotice /></div>
      <ComplaintForm />
    </InfoPage>
  );
}
