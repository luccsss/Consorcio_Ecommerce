import { ProfileForm } from "@/components/account/profile-form";

export const metadata = { title: "Mis datos — Consorcio Imperio Perú" };

export default function ProfilePage() {
  return (
    <>
      <h2 className="mb-4 text-3xl font-bold">Mis datos</h2>
      <ProfileForm />
    </>
  );
}
