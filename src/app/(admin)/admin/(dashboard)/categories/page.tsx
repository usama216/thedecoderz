import { CategoryForm, DeleteCategoryButton } from "@/components/admin/category-form";
import { Notice } from "@/components/admin/ui";
import { canManageCategories, requireUser } from "@/lib/auth/session";
import { listCategories } from "@/lib/posts/admin-queries";

export const metadata = { title: "Categories" };

export default async function CategoriesPage() {
  const user = await requireUser();
  if (!canManageCategories(user)) return <Notice tone="error">Only editors and admins can manage categories.</Notice>;
  const categories = await listCategories();

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
      <div>
        <h1 className="text-4xl font-extrabold tracking-[-0.04em]">Categories</h1>
        <p className="mt-1 text-soft">Group stories by topic, e.g. Economy, Politics, AI Tools, Scholarships.</p>
        {categories.length === 0 ? (
          <p className="mt-8 text-muted">No categories yet.</p>
        ) : (
          <ul className="mt-8 divide-y divide-line rounded-3xl ring-1 ring-line ring-inset">
            {categories.map((c) => (
              <li key={c.id} className="flex items-center justify-between gap-4 px-5 py-4">
                <div>
                  <p className="font-bold">{c.name}</p>
                  <p className="font-mono text-xs text-muted">{c.slug}</p>
                </div>
                <DeleteCategoryButton id={c.id} name={c.name} />
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="rounded-3xl bg-surface p-6 ring-1 ring-line ring-inset lg:self-start">
        <h2 className="text-xl font-extrabold">Add a category</h2>
        <CategoryForm />
      </div>
    </div>
  );
}
