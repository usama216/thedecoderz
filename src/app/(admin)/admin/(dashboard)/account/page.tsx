import { notFound } from "next/navigation";
import { PasswordForm, ProfileForm } from "@/components/admin/team-forms";
import { PageHeader, Panel } from "@/components/admin/ui";
import { requireUser } from "@/lib/auth/session";
import { getUserProfile } from "@/lib/posts/admin-queries";

export const metadata = { title: "My account" };

export default async function AccountPage() {
  const user = await requireUser();
  const profile = await getUserProfile(user.id);
  if (!profile) notFound();

  return (
    <div className="space-y-6">
      <PageHeader title="My account" description={`${profile.email} · ${profile.role}`} />
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Profile">
          <div className="p-6">
            <ProfileForm name={profile.name} bio={profile.bio} />
          </div>
        </Panel>
        <Panel title="Password">
          <div className="p-6">
            <PasswordForm />
          </div>
        </Panel>
      </div>
    </div>
  );
}
