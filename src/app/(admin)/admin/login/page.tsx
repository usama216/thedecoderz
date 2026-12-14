import { LensMark } from "@/components/brand/lens-mark";
import { LoginForm } from "@/components/admin/login-form";

export const metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <main className="flex flex-1 items-center justify-center px-5 py-16">
      <div className="w-full max-w-sm">
        <div className="mb-10 flex flex-col items-center text-center">
          <LensMark className="h-14 w-auto" />
          <h1 className="mt-6 text-3xl font-extrabold tracking-[-0.03em]">Decoderz admin</h1>
          <p className="mt-2 text-soft">Sign in to write and publish stories.</p>
        </div>
        <div className="rounded-3xl bg-surface p-7 ring-1 ring-line ring-inset">
          <LoginForm />
        </div>
      </div>
    </main>
  );
}
