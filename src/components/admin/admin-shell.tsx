import type { ReactNode } from "react";
import { navForRole } from "@/config/admin-nav";
import { requireUser } from "@/lib/auth/session";
import { AdminSidebar } from "./admin-sidebar";

/** Checks the session, then renders the dashboard chrome (sidebar + content area). */
export async function AdminShell({ children }: { children: ReactNode }) {
  const user = await requireUser();

  return (
    <div className="flex min-h-dvh flex-col lg:flex-row">
      <AdminSidebar groups={navForRole(user.role)} user={{ name: user.name, email: user.email, role: user.role }} />
      <main className="w-full min-w-0 flex-1 px-5 py-8 sm:px-8 lg:px-12 lg:py-10">
        <div className="mx-auto w-full max-w-6xl">{children}</div>
      </main>
    </div>
  );
}
