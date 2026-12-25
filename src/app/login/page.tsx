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

      <div className="w-full max-w-[620px]">
        <div className="mb-5 flex justify-center">
          <Brand />
        </div>

        <section className="card overflow-hidden" aria-labelledby="login-title">
          <span className="stripe" aria-hidden="true" />
          <div className="p-5 sm:p-8">
            <h1
              id="login-title"
              className="font-display text-[26px] font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-[30px]"
            >
              Pilih akun
            </h1>
            <p className="mt-2 text-[13.5px] leading-relaxed text-ink-muted">
              Ini login demo: pilih salah satu mahasiswa untuk masuk. Tidak perlu password.
            </p>

            {viewer ? (
              <p className="mt-4 rounded-[14px] bg-primary-soft px-4 py-3 text-[12.5px] leading-relaxed text-primary-text">
                Saat ini kamu masuk sebagai <span className="font-semibold">{viewer.full_name}</span>. Pilih akun lain
                untuk ganti akun.
              </p>
            ) : null}

            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {students.map((student) => {
                const active = viewer?.student_id === student.student_id;
                return (
                  <form key={student.student_id} action={loginAction}>
                    <input type="hidden" name="student_id" value={student.student_id} />
                    <button
                      type="submit"
                      className={`flex w-full items-center gap-3 rounded-[16px] border p-3 text-left transition-colors ${
                        active
                          ? "border-[var(--primary)] bg-[var(--primary-soft)]"
                          : "border-line bg-[var(--surface-3)] hover:bg-[var(--surface-hover)]"
                      }`}
                    >
                      <Avatar student={student} size="md" />
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-1.5">
                          <span className="min-w-0 truncate text-[13.5px] font-semibold text-ink">
                            {student.full_name}
                          </span>
                          {active ? <span className="badge badge-soft ml-1 shrink-0">Aktif</span> : null}
                        </span>
                        <span className="block truncate font-mono text-[11px] text-ink-muted">
                          @{student.username}
                        </span>
                        <span className="mt-0.5 block truncate text-[12px] text-ink-muted">
                          {student.bio ?? "Belum ada bio."}
                        </span>
                      </span>
                      <Icon name="chevron-right" size={18} className="shrink-0 text-ink-muted" />
                    </button>
                  </form>
                );
              })}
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
