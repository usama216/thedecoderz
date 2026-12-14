import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

/**
 * Public website shell (header + footer). Every public section — news, blog,
 * study-abroad, jobs — goes inside this (site) group and gets the same shell.
 * A future admin panel goes in a separate (admin) group with its own layout.
 */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </>
  );
}
