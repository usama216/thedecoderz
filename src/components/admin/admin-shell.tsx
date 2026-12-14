import Link from "next/link";
import type { ReactNode } from "react";
import { LensMark } from "@/components/brand/lens-mark";
import { logout } from "@/lib/auth/actions";
import { canManageCategories, requireUser } from "@/lib/auth/session";

/** Checks the session, then renders the admin chrome around the page. */
export async function AdminShell({ children }: { children: ReactNode }) {
  const user = await requireUser();

  const links = [
    { href: "/admin", label: "Posts" },
    { href: "/admin/posts/new", label: "New post" },
    ...(canManageCategories(user) ? [{ href: "/admin/categories", label: "Categories" }] : []),
  ];

  return (
    <>
      <header className="border-b border-line">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <div className="flex items-center gap-6">
            <Link href="/admin" className="flex items-center gap-2 font-extrabold">
              <LensMark className="h-7 w-auto" />
              <span className="hidden sm:inline">Admin</span>
            </Link>
            <nav aria-label="Admin" className="flex gap-1">
              {links.map((l) => (
                <Link key={l.href} href={l.href} className="rounded-full px-3 py-1.5 text-sm font-semibold text-soft hover:bg-surface hover:text-paper">
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <Link href="/" target="_blank" className="hidden text-soft hover:text-accent md:inline">
              View site ↗
            </Link>
            <span className="hidden text-muted sm:inline">
              {user.name} · {user.role}
            </span>
            <form action={logout}>
              <button type="submit" className="rounded-full px-3 py-1.5 font-semibold ring-1 ring-line hover:text-accent hover:ring-accent">
                Log out
              </button>
            </form>
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-10 sm:px-8">{children}</main>
    </>
  );
}
