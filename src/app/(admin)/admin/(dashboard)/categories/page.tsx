import Link from "next/link";
import { CategoryForm, DeleteCategoryButton } from "@/components/admin/category-form";
import { EmptyState, Notice, PageHeader, Panel } from "@/components/admin/ui";
import { canManageCategories, requireUser } from "@/lib/auth/session";
import { listCategoriesWithCounts } from "@/lib/posts/admin-queries";

export const metadata = { title: "Topics" };

export default async function TopicsAdminPage() {
  const user = await requireUser();
  if (!canManageCategories(user)) return <Notice tone="error">Only editors and admins can manage topics.</Notice>;
  const topics = await listCategoriesWithCounts();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Topics"
        description="Group posts by subject. Every topic with a published post gets its own page on the site — good for readers and for Google."
      />

      <div className="grid gap-6 xl:grid-cols-[1fr_340px]">
        {topics.length === 0 ? (
          <EmptyState title="No topics yet.">
            Start broad: News &amp; Politics, World, Money &amp; Business, Tech &amp; AI, Science, Health, History, Life &amp; Culture.
          </EmptyState>
        ) : (
          <Panel>
            <ul className="divide-y divide-line">
              {topics.map((topic) => (
                <li key={topic.id} className="px-6 py-4">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="min-w-0">
                      <p className="font-bold">{topic.name}</p>
                      <p className="mt-0.5 font-mono text-xs text-muted">
                        /topics/{topic.slug} · {topic.published} live · {topic.total - topic.published} draft
                      </p>
                    </div>
                    <div className="flex items-center gap-4 text-sm font-semibold">
                      {topic.published > 0 && (
                        <Link href={`/topics/${topic.slug}`} target="_blank" className="text-soft hover:text-paper">
                          View ↗
                        </Link>
                      )}
                      <DeleteCategoryButton id={topic.id} name={topic.name} />
                    </div>
                  </div>
                  {topic.description && <p className="mt-2 text-sm text-soft">{topic.description}</p>}
                  <details className="group mt-3">
                    <summary className="cursor-pointer list-none text-sm font-semibold text-accent hover:underline [&::-webkit-details-marker]:hidden">
                      <span className="group-open:hidden">Edit</span>
                      <span className="hidden group-open:inline">Close</span>
                    </summary>
                    <div className="mt-4 max-w-md">
                      <CategoryForm category={topic} />
                    </div>
                  </details>
                </li>
              ))}
            </ul>
          </Panel>
        )}

        <Panel title="Add a topic" className="xl:self-start">
          <div className="p-6">
            <CategoryForm />
          </div>
        </Panel>
      </div>
    </div>
  );
}
