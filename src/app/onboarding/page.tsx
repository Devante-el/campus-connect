import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Brand } from "@/components/nav";
import { OnboardingForm } from "@/components/onboarding-form";
import { ThemeToggle } from "@/components/theme-toggle";
import { signOutAction } from "@/lib/actions";
import { getAuthUser, getStudentByAuthId } from "@/lib/session";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Lengkapi profil" };

export default async function OnboardingPage() {
  const user = await getAuthUser();
  if (!user) redirect("/login");

  const existing = await getStudentByAuthId(user.id);
  if (existing) redirect("/");

  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center px-4 py-10">
      <div className="absolute right-4 top-4">
        <ThemeToggle />
      </div>

      <div className="w-full max-w-[440px]">
        <div className="mb-5 flex justify-center">
          <Brand />
        </div>

        <section className="card overflow-hidden" aria-labelledby="onboarding-title">
          <span className="stripe" aria-hidden="true" />
          <div className="p-5 sm:p-8">
            <h1
              id="onboarding-title"
              className="text-balance font-display text-[26px] font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-[30px]"
            >
              Lengkapi profilmu
            </h1>
            <p className="mt-2 text-[13.5px] leading-relaxed text-ink-muted">
              Akunmu sudah aktif. Sekarang buat profil mahasiswa yang tampil di feed dan komentar.
            </p>
            <p className="mt-2 font-mono text-[11.5px] text-ink-muted">{user.email}</p>

            <div className="mt-5">
              <OnboardingForm defaultName={user.name ?? ""} />
            </div>

            <form action={signOutAction} className="mt-4 flex justify-center">
              <button type="submit" className="btn btn-secondary btn-sm px-3 text-primary-text">
                Keluar
              </button>
            </form>
          </div>
        </section>
      </div>
    </main>
  );
}
