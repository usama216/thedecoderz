import type { IconName } from "@/components/admin/icons";
import type { UserRole } from "@/db/schema";
import { platformSections } from "./sections";

/**
 * The admin sidebar. To add a feature to the dashboard, add its page under
 * src/app/(admin)/admin/(dashboard)/<name>/ and one entry here.
 *
 * - roles: who sees it (everyone when left out). The page must check too.
 * - soon: shown greyed out with a "Soon" badge, not clickable.
 */
export type AdminNavItem = {
  label: string;
  href: string;
  icon: IconName;
  roles?: UserRole[];
  soon?: boolean;
};

export type AdminNavGroup = { label?: string; items: AdminNavItem[] };

const sectionIcons: Record<string, IconName> = {
  "study-abroad": "study",
  jobs: "jobs",
  "tech-tools": "tools",
  videos: "videos",
};

export const adminNav: AdminNavGroup[] = [
  {
    items: [{ label: "Overview", href: "/admin", icon: "overview" }],
  },
  {
    label: "Content",
    items: [
      { label: "All posts", href: "/admin/posts", icon: "posts" },
      { label: "News", href: "/admin/posts?type=news", icon: "news" },
      { label: "Blog", href: "/admin/posts?type=blog", icon: "blog" },
      { label: "New post", href: "/admin/posts/new", icon: "plus" },
      { label: "Topics", href: "/admin/categories", icon: "topics", roles: ["admin", "editor"] },
    ],
  },
  {
    // Every section that is planned but not built yet shows up here automatically.
    label: "Coming soon",
    items: platformSections
      .filter((section) => section.status === "coming-soon")
      .map((section) => ({
        label: section.title,
        href: `/admin/${section.slug}`,
        icon: sectionIcons[section.slug] ?? "posts",
        soon: true,
      })),
  },
  {
    label: "Manage",
    items: [
      { label: "Team", href: "/admin/team", icon: "team", roles: ["admin"] },
      { label: "My account", href: "/admin/account", icon: "account" },
    ],
  },
];

export function navForRole(role: UserRole): AdminNavGroup[] {
  return adminNav
    .map((group) => ({ ...group, items: group.items.filter((item) => !item.roles || item.roles.includes(role)) }))
    .filter((group) => group.items.length > 0);
}
