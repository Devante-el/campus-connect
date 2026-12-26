"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";
import { completeOnboardingAction } from "@/lib/actions";

export function OnboardingForm({ defaultName }: { defaultName: string }) {
  const [error, setError] = useState<string | null>(null);
  const [username, setUsername] = useState("");
  const [fullName, setFullName] = useState(defaultName);
  const [bio, setBio] = useState("");

  async function submit(formData: FormData) {
    setError(null);
    const result = await completeOnboardingAction(formData);
    if (result?.error) setError(result.error);
  }

  return (
    <form action={submit} className="flex flex-col gap-4">
      {error ? (
        <p
          role="alert"
          className="rounded-[12px] bg-danger-soft px-3.5 py-2.5 text-[12.5px] font-medium leading-relaxed text-danger"
        >
          {error}
        </p>
      ) : null}

      <div className="flex flex-col gap-1.5">
        <label htmlFor="onboarding-username" className="text-[12.5px] font-semibold text-ink">
          Username
        </label>
        <div className="relative">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 font-mono text-[13px] text-ink-muted"
          >
            @
          </span>
          <input
            id="onboarding-username"
            name="username"
            type="text"
            required
            minLength={3}
            maxLength={30}
            pattern="[a-z0-9_]{3,30}"
            autoCapitalize="none"
            autoComplete="username"
            spellCheck={false}
            placeholder="nama_unik"
            aria-describedby="onboarding-username-help"
            className="field pl-8"
            value={username}
            onChange={(event) => {
              setUsername(event.target.value.toLowerCase());
              setError(null);
            }}
          />
        </div>
        <p id="onboarding-username-help" className="text-[11.5px] leading-relaxed text-ink-muted">
          3-30 karakter: huruf kecil, angka, atau underscore.
        </p>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="onboarding-full-name" className="text-[12.5px] font-semibold text-ink">
          Nama lengkap
        </label>
        <input
          id="onboarding-full-name"
          name="full_name"
          type="text"
          required
          minLength={2}
          maxLength={80}
          autoComplete="name"
          className="field"
          value={fullName}
          onChange={(event) => {
            setFullName(event.target.value);
            setError(null);
          }}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="onboarding-bio" className="text-[12.5px] font-semibold text-ink">
          Bio <span className="font-normal text-ink-muted">(opsional)</span>
        </label>
        <textarea
          id="onboarding-bio"
          name="bio"
          rows={3}
          maxLength={160}
          placeholder="Ceritakan sedikit tentang dirimu, jurusan, atau minatmu..."
          className="field min-h-[96px] resize-none"
          value={bio}
          onChange={(event) => setBio(event.target.value)}
        />
      </div>

      <OnboardingSubmit />
    </form>
  );
}

function OnboardingSubmit() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="btn btn-grad min-h-11 w-full">
      {pending ? "Menyimpan profil..." : "Simpan profil"}
    </button>
  );
}
