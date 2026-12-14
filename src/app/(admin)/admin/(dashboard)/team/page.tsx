import { AddMemberForm, RemoveMemberButton, ResetPasswordForm, RoleSelect } from "@/components/admin/team-forms";
import { roleDescriptions } from "@/lib/auth/roles";
import { Notice, PageHeader, Panel } from "@/components/admin/ui";
import { canManageTeam, requireUser } from "@/lib/auth/session";
import { listTeam } from "@/lib/posts/admin-queries";
import { formatDate } from "@/lib/posts/shared";

export const metadata = { title: "Team" };

export default async function TeamPage() {
  const user = await requireUser();
  if (!canManageTeam(user)) return <Notice tone="error">Only admins can manage the team.</Notice>;
  const team = await listTeam();

  return (
    <div className="space-y-6">
      <PageHeader title="Team" description={`${team.length} ${team.length === 1 ? "person" : "people"} can sign in to this dashboard.`} />

      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <Panel>
            <ul className="divide-y divide-line">
              {team.map((member) => {
                const isMe = member.id === user.id;
                return (
                  <li key={member.id} className="px-6 py-4">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="min-w-0">
                        <p className="font-bold">
                          {member.name} {isMe && <span className="font-mono text-[10px] tracking-[0.14em] text-accent">YOU</span>}
                        </p>
                        <p className="truncate text-sm text-soft">{member.email}</p>
                        <p className="mt-0.5 font-mono text-[11px] text-muted">
                          {member.posts} {member.posts === 1 ? "post" : "posts"} · joined {formatDate(member.createdAt.toISOString())}
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                        {isMe ? (
                          <span className="rounded-lg px-3 py-1.5 text-sm font-semibold text-soft capitalize ring-1 ring-line ring-inset">
                            {member.role}
                          </span>
                        ) : (
                          <>
                            <RoleSelect id={member.id} role={member.role} />
                            <RemoveMemberButton id={member.id} name={member.name} />
                          </>
                        )}
                      </div>
                    </div>
                    {!isMe && (
                      <details className="group mt-3">
                        <summary className="cursor-pointer list-none text-sm font-semibold text-accent hover:underline [&::-webkit-details-marker]:hidden">
                          <span className="group-open:hidden">Reset password</span>
                          <span className="hidden group-open:inline">Close</span>
                        </summary>
                        <div className="mt-4 max-w-sm">
                          <ResetPasswordForm id={member.id} />
                        </div>
                      </details>
                    )}
                  </li>
                );
              })}
            </ul>
          </Panel>

          <Panel title="Roles">
            <dl className="divide-y divide-line">
              {Object.entries(roleDescriptions).map(([role, text]) => (
                <div key={role} className="flex gap-4 px-6 py-3 text-sm">
                  <dt className="w-20 flex-none font-bold capitalize">{role}</dt>
                  <dd className="text-soft">{text}</dd>
                </div>
              ))}
            </dl>
          </Panel>
        </div>

        <Panel title="Add a team member" className="xl:self-start">
          <div className="p-6">
            <AddMemberForm />
          </div>
        </Panel>
      </div>
    </div>
  );
}
