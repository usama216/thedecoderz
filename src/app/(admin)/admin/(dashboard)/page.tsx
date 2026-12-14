import Link from "next/link";
import { Icon, type IconName } from "@/components/admin/icons";
import { PostsTable } from "@/components/admin/posts-table";
import { EmptyState, PageHeader, Panel, primaryButtonClass, secondaryButtonClass } from "@/components/admin/ui";
import { requireUser } from "@/lib/auth/session";
import { getDashboardStats, listPostsForAdmin } from "@/lib/posts/admin-queries";

export const metadata = { title: "Overview" };

function Stat({ label, value, hint, href }: { label: string; value: number; hint?: string; href?: string }) {
  const body = (
    <>
      <p className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">{label}</p>
      <p className="mt-3 text-4xl font-extrabold tracking-[-0.04em]">{value}</p>
      {hint && <p className="mt-1 text-sm text-soft">{hint}</p>}
    </>
  );
  const className = "block rounded-3xl bg-surface p-6 ring-1 ring-line ring-inset";
  return href ? (
    <Link href={href} className={`${className} transition-colors hover:ring-accent`}>
      {body}
    </Link>
  ) : (
    <div className={className}>{body}</div>
  );
}

function QuickAction({ href, icon, title, body }: { href: string; icon: IconName; title: string; body: string }) {
  return (
    <Link href={href} className="group flex gap-4 px-6 py-4 transition-colors hover:bg-ink/40">
      <span className="flex size-10 flex-none items-center justify-center rounded-xl bg-ink text-accent ring-1 ring-line ring-inset">
        <Icon name={icon} className="size-5" />
      </span>
      <span>
        <span className="block font-bold group-hover:text-accent">{title}</span>
        <span className="block text-sm text-soft">{body}</span>
      </span>
    </Link>
  );
}

const seoChecklist = [
  "Title says exactly what the reader will learn (under 60 characters works best).",
  "A one- or two-sentence summary — Google often shows it under your title.",
  "A topic chosen, so the post appears on its topic page.",
  "A cover image (1200×675) with a real description in the alt text.",
  "Sub-headings (H2) for each part, and links to your sources.",
];

export default async function OverviewPage() {
  const user = await requireUser();
  const [stats, recent, drafts] = await Promise.all([
    getDashboardStats(user),
    listPostsForAdmin(user, {}, 6),
    listPostsForAdmin(user, { status: "draft" }, 5),
  ]);
  const firstName = user.name.split(/\s+/)[0];

  return (
    <div className="space-y-8">
      <PageHeader
        title={`Welcome back, ${firstName}`}
        description="Here is what is happening on The Decoderz."
        actions={
          <>
            <Link href="/" target="_blank" className={secondaryButtonClass}>
              View site ↗
            </Link>
            <Link href="/admin/posts/new" className={primaryButtonClass}>
              + New post
            </Link>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Published" value={stats.published} hint={`${stats.publishedThisWeek} in the last 7 days`} href="/admin/posts?status=published" />
        <Stat label="Drafts" value={stats.drafts} hint="Waiting to go live" href="/admin/posts?status=draft" />
        <Stat label="News" value={stats.news} hint={`Blog: ${stats.blog}`} href="/admin/posts?type=news" />
        {user.role === "admin" ? (
          <Stat label="Team" value={stats.team} hint={`${stats.topics} topics`} href="/admin/team" />
        ) : (
          <Stat label="Topics" value={stats.topics} />
        )}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_340px]">
        <Panel
          title="Recently updated"
          action={
            <Link href="/admin/posts" className="text-sm font-semibold text-accent hover:underline">
              All posts →
            </Link>
          }
        >
          {recent.length ? (
            <PostsTable posts={recent} compact />
          ) : (
            <div className="p-6">
              <EmptyState title="No posts yet.">Write your first story — it stays a draft until you publish it.</EmptyState>
            </div>
          )}
        </Panel>

        <div className="space-y-6">
          <Panel title="Quick actions">
            <div className="divide-y divide-line">
              <QuickAction href="/admin/posts/new?type=news" icon="news" title="Write news" body="A timely story, explained." />
              <QuickAction href="/admin/posts/new?type=blog" icon="blog" title="Write an explainer" body="An in-depth blog post." />
              {user.role !== "author" && (
                <QuickAction href="/admin/categories" icon="topics" title="Manage topics" body="Group posts for readers and Google." />
              )}
            </div>
          </Panel>

          {drafts.length > 0 && (
            <Panel title="Drafts in progress">
              <ul className="divide-y divide-line">
                {drafts.map((d) => (
                  <li key={d.id}>
                    <Link href={`/admin/posts/${d.id}`} className="block px-6 py-3 text-sm font-semibold hover:bg-ink/40 hover:text-accent">
                      {d.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </Panel>
          )}

          <Panel title="Before you publish">
            <ul className="space-y-3 p-6 text-sm text-soft">
              {seoChecklist.map((item) => (
                <li key={item} className="flex gap-3">
                  <Icon name="check" className="mt-0.5 size-4 flex-none text-pakistan" />
                  {item}
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </div>
    </div>
  );
}
