import { Suspense } from "react";
import { AdminShell } from "@/components/admin/admin-shell";

// Everything under here reads the session cookie, so it renders per request
// inside this Suspense boundary (required with Cache Components).
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<p className="p-10 text-center text-muted">Loading…</p>}>
      <AdminShell>{children}</AdminShell>
    </Suspense>
  );
}
