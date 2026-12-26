"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";
import { signInAction, signUpAction } from "@/lib/actions";

type Mode = "signin" | "signup";

export function AuthForm() {
  const [mode, setMode] = useState<Mode>("signin");
  const [error, setError] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");

  function switchMode(next: Mode) {
    setMode(next);
    setError(null);
  }

  async function submitSignIn(formData: FormData) {
    setError(null);
    const result = await signInAction(formData);
    if (result?.error) setError(result.error);
  }

  async function submitSignUp(formData: FormData) {
    setError(null);
    const result = await signUpAction(formData);
    if (result?.error) setError(result.error);
  }

  const tabClass = (active: boolean) =>
    `min-h-10 rounded-full px-3 text-[13px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)] ${
      active ? "bg-[var(--primary)] text-[var(--on-primary)] shadow-sm" : "text-ink-muted hover:text-ink"
    }`;

  return (
    <div className="flex flex-col gap-5">
      <div
        role="tablist"
        aria-label="Pilih masuk atau daftar"
        className="grid grid-cols-2 gap-1 rounded-full border border-line bg-[var(--surface-3)] p-1"
      >
        <button
          type="button"
          role="tab"
          id="auth-tab-signin"
          aria-selected={mode === "signin"}
          aria-controls="auth-panel-signin"
          className={tabClass(mode === "signin")}
          onClick={() => switchMode("signin")}
        >
          Masuk
        </button>
        <button
          type="button"
          role="tab"
          id="auth-tab-signup"
          aria-selected={mode === "signup"}
          aria-controls="auth-panel-signup"
          className={tabClass(mode === "signup")}
          onClick={() => switchMode("signup")}
        >
          Daftar
        </button>
      </div>

      {error ? (
        <p
          role="alert"
          className="rounded-[12px] bg-danger-soft px-3.5 py-2.5 text-[12.5px] font-medium leading-relaxed text-danger"
        >
          {error}
        </p>
      ) : null}

      {mode === "signin" ? (
        <form
          id="auth-panel-signin"
          role="tabpanel"
          aria-labelledby="auth-tab-signin"
          action={submitSignIn}
          className="flex flex-col gap-3.5"
        >
          <div className="flex flex-col gap-1.5">
            <label htmlFor="signin-email" className="text-[12.5px] font-semibold text-ink">
              Email
            </label>
            <input
              id="signin-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="nama@email.com"
              className="field"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setError(null);
              }}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="signin-password" className="text-[12.5px] font-semibold text-ink">
              Password
            </label>
            <input
              id="signin-password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              className="field"
            />
          </div>
          <AuthSubmit label="Masuk" pendingLabel="Memeriksa..." />
        </form>
      ) : (
        <form
          id="auth-panel-signup"
          role="tabpanel"
          aria-labelledby="auth-tab-signup"
          action={submitSignUp}
          className="flex flex-col gap-3.5"
        >
          <div className="flex flex-col gap-1.5">
            <label htmlFor="signup-name" className="text-[12.5px] font-semibold text-ink">
              Nama lengkap
            </label>
            <input
              id="signup-name"
              name="name"
              type="text"
              required
              minLength={2}
              maxLength={80}
              autoComplete="name"
              placeholder="Nama yang tampil di profil"
              className="field"
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                setError(null);
              }}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="signup-email" className="text-[12.5px] font-semibold text-ink">
              Email
            </label>
            <input
              id="signup-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="nama@email.com"
              className="field"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setError(null);
              }}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="signup-password" className="text-[12.5px] font-semibold text-ink">
              Password
            </label>
            <input
              id="signup-password"
              name="password"
              type="password"
              required
              minLength={8}
              maxLength={128}
              autoComplete="new-password"
              placeholder="Minimal 8 karakter"
              className="field"
            />
            <p className="text-[11.5px] leading-relaxed text-ink-muted">
              Setelah daftar, kamu akan memilih username dan melengkapi profil.
            </p>
          </div>
          <AuthSubmit label="Buat akun" pendingLabel="Mendaftarkan..." />
        </form>
      )}
    </div>
  );
}

function AuthSubmit({ label, pendingLabel }: { label: string; pendingLabel: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="btn btn-grad mt-1 min-h-11 w-full">
      {pending ? pendingLabel : label}
    </button>
  );
}
