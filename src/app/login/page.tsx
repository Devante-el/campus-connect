import type { Metadata } from "next";
import { Brand } from "@/components/nav";
import { Avatar } from "@/components/avatar";
import { Icon } from "@/components/icons";
import { ThemeToggle } from "@/components/theme-toggle";
import { loginAction } from "@/lib/actions";
import { getAllStudents } from "@/lib/queries/students";
import { getViewer } from "@/lib/session";

export const metadata: Metadata = { title: "Masuk" };

export default async function LoginPage() {
  const [students, viewer] = await Promise.all([getAllStudents(), getViewer()]);

  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center px-4 py-10">
      <div className="absolute right-4 top-4">
        <ThemeToggle />
      </div>

      <div className="w-full max-w-[700px]">
        <div className="mb-5 flex items-center">
          <Brand />
        </div>

        <section className="card p-5 sm:p-7" aria-labelledby="login-title">
          <h1 id="login-title" className="font-display text-2xl font-bold tracking-tight text-ink">
            Pilih akun
          </h1>
          <p className="mt-1.5 max-w-[60ch] text-sm leading-relaxed text-ink-muted">
            Ini login demo: pilih salah satu mahasiswa untuk masuk. Tidak perlu password.
          </p>

          {viewer ? (
            <p className="mt-4 rounded-xl bg-primary-soft px-3.5 py-2.5 text-[13px] leading-relaxed text-primary-text">
              Saat ini kamu masuk sebagai <span className="font-semibold">{viewer.full_name}</span>. Pilih akun lain untuk
              ganti akun.
            </p>
          ) : null}

          <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {students.map((student) => (
              <form key={student.student_id} action={loginAction}>
                <input type="hidden" name="student_id" value={student.student_id} />
                <button type="submit" className="account-option">
                  <Avatar student={student} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold text-ink">{student.full_name}</span>
                    <span className="block truncate font-mono text-[11px] text-ink-muted">@{student.username}</span>
                    <span className="mt-0.5 block truncate text-xs text-ink-muted">
                      {student.bio ?? "Belum ada bio."}
                    </span>
                  </span>
                  <Icon name="chevron-right" size={18} className="shrink-0 text-ink-muted" />
                </button>
              </form>
            ))}
          </div>
        </section>

        <p className="mt-4 text-center text-xs text-ink-muted">Campus Connect, proyek belajar PostgreSQL</p>
      </div>
    </main>
  );
}
