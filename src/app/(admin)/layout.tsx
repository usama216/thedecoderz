import type { Metadata } from "next";

// The admin panel must never appear in search results.
export const metadata: Metadata = {
  title: { default: "Admin", template: "%s · Admin · The Decoderz" },
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return <div className="admin-ui flex min-h-dvh flex-col bg-ink">{children}</div>;
}
