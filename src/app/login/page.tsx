import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthForm } from "@/components/auth-form";
import { Brand } from "@/components/nav";
import { ThemeToggle } from "@/components/theme-toggle";
import { getAuthUser, getStudentByAuthId } from "@/lib/session";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Masuk" };

export default async function LoginPage() {
  const user = await getAuthUser();
  if (user) {
    const viewer = await getStudentByAuthId(user.id);
    redirect(viewer ? "/" : "/onboarding");
  }

  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center px-4 py-10">
      <div className="absolute right-4 top-4">
        <ThemeToggle />
      </div>

      <div className="w-full max-w-[440px]">
        <div className="mb-5 flex justify-center">
          <Brand />
        </div>

        <section className="card overflow-hidden" aria-labelledby="login-title">
          <span className="stripe" aria-hidden="true" />
          <div className="p-5 sm:p-8">
            <h1
              id="login-title"
              className="text-balance font-display text-[26px] font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-[30px]"
            >
              Masuk ke Campus Connect
            </h1>
            <p className="mt-2 text-[13.5px] leading-relaxed text-ink-muted">
              Pakai email dan password. Belum punya akun? Pilih tab Daftar untuk membuat akun baru.
            </p>

            <div className="mt-5">
              <AuthForm />
            </div>
          </div>
        </section>

        <p className="mt-5 text-center text-[11.5px] text-ink-muted">
          Campus Connect, proyek belajar PostgreSQL
        </p>
      </div>
    </main>
  );
}
