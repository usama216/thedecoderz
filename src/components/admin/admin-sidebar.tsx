"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useState } from "react";
import { LensMark } from "@/components/brand/lens-mark";
import type { AdminNavGroup, AdminNavItem } from "@/config/admin-nav";
import { logout } from "@/lib/auth/actions";
import { Icon } from "./icons";

type SidebarUser = { name: string; email: string; role: string };

function useIsActive() {
  const pathname = usePathname();
  const params = useSearchParams();

  return (item: AdminNavItem) => {
    const [path, query] = item.href.split("?");
    if (query) {
      const wanted = new URLSearchParams(query);
      return pathname === path && [...wanted].every(([k, v]) => params.get(k) === v);
    }
    if (path === "/admin") return pathname === "/admin";
    if (path === "/admin/posts") {
      // "All posts" stays active while editing a post, but not on the filtered views or "New post".
      return (pathname === path && !params.get("type")) || (pathname.startsWith("/admin/posts/") && pathname !== "/admin/posts/new");
    }
    return pathname === path || pathname.startsWith(`${path}/`);
  };
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function NavList({ groups, onNavigate }: { groups: AdminNavGroup[]; onNavigate: () => void }) {
  const isActive = useIsActive();
  return (
    <nav aria-label="Admin" className="flex-1 space-y-7 overflow-y-auto px-3 py-6">
      {groups.map((group, i) => (
        <div key={group.label ?? i}>
          {group.label && (
            <p className="px-3 pb-2 font-mono text-[10px] tracking-[0.2em] text-muted uppercase">{group.label}</p>
          )}
          <ul className="space-y-0.5">
            {group.items.map((item) =>
              item.soon ? (
                <li key={item.href}>
                  <span
                    aria-disabled
                    className="flex cursor-not-allowed items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold text-muted/70"
                  >
                    <Icon name={item.icon} className="size-[18px] flex-none" />
                    <span className="flex-1">{item.label}</span>
                    <span className="rounded-full bg-line px-2 py-0.5 font-mono text-[9px] tracking-[0.14em] text-soft">SOON</span>
                  </span>
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    aria-current={isActive(item) ? "page" : undefined}
                    className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold text-soft transition-colors hover:bg-surface hover:text-paper aria-[current=page]:bg-accent/10 aria-[current=page]:text-accent"
                  >
                    <Icon name={item.icon} className="size-[18px] flex-none" />
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </div>
      ))}
    </nav>
  );
}

function SidebarBody({ groups, user, onNavigate }: { groups: AdminNavGroup[]; user: SidebarUser; onNavigate: () => void }) {
  return (
    <>
      <div className="flex h-16 flex-none items-center gap-2.5 border-b border-line px-6">
        <Link href="/admin" onClick={onNavigate} className="flex items-center gap-2.5 font-extrabold tracking-[-0.02em]">
          <LensMark className="h-7 w-auto" />
          <span>
            Decoderz <span className="font-mono text-[10px] font-medium tracking-[0.2em] text-accent">ADMIN</span>
          </span>
        </Link>
      </div>

      <NavList groups={groups} onNavigate={onNavigate} />

      <div className="flex-none space-y-1 border-t border-line p-3">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold text-soft hover:bg-surface hover:text-paper"
        >
          <Icon name="external" className="size-[18px]" />
          View website
        </Link>
        <div className="flex items-center gap-3 rounded-xl px-3 py-2">
          <span className="flex size-9 flex-none items-center justify-center rounded-full bg-accent font-bold text-ink">
            {initials(user.name)}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold">{user.name}</p>
            <p className="truncate font-mono text-[10px] tracking-[0.14em] text-muted uppercase">{user.role}</p>
          </div>
          <form action={logout}>
            <button
              type="submit"
              title="Log out"
              className="rounded-lg p-2 text-muted hover:bg-surface hover:text-accent"
            >
              <Icon name="logout" className="size-[18px]" />
              <span className="sr-only">Log out</span>
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

/** Fixed sidebar on large screens, slide-in drawer with a top bar on small ones. */
export function AdminSidebar({ groups, user }: { groups: AdminNavGroup[]; user: SidebarUser }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      {/* Mobile top bar */}
      <div className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-line bg-ink/95 px-4 backdrop-blur lg:hidden">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-controls="admin-drawer"
          className="rounded-lg p-2 text-soft hover:bg-surface hover:text-paper"
        >
          <Icon name="menu" className="size-6" />
          <span className="sr-only">Open menu</span>
        </button>
        <Link href="/admin" className="flex items-center gap-2 font-extrabold">
          <LensMark className="h-6 w-auto" />
          Admin
        </Link>
        <Link href="/admin/posts/new" className="rounded-lg p-2 text-accent hover:bg-surface">
          <Icon name="plus" className="size-6" />
          <span className="sr-only">New post</span>
        </Link>
      </div>

      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-dvh w-64 flex-none flex-col border-r border-line bg-ink lg:flex">
        <SidebarBody groups={groups} user={user} onNavigate={() => {}} />
      </aside>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button type="button" aria-label="Close menu" onClick={close} className="absolute inset-0 bg-black/60" />
          <aside id="admin-drawer" className="relative flex h-full w-72 max-w-[85vw] flex-col bg-ink ring-1 ring-line">
            <button
              type="button"
              onClick={close}
              className="absolute top-4 right-3 rounded-lg p-1.5 text-muted hover:text-paper"
            >
              <Icon name="close" className="size-5" />
              <span className="sr-only">Close menu</span>
            </button>
            <SidebarBody groups={groups} user={user} onNavigate={close} />
          </aside>
        </div>
      )}
    </>
  );
}
