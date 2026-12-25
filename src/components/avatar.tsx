import { initials } from "@/lib/format";

type AvatarStudent = { student_id: number; full_name: string };

const SIZES = {
  sm: "size-8 text-[11px]",
  md: "size-10 text-[13px]",
  lg: "size-[68px] text-[20px]",
} as const;

/* 5 tone; string literal supaya kelas ada di CSS dan mudah di-scan. */
const TONES = [
  "avatar-tone-0",
  "avatar-tone-1",
  "avatar-tone-2",
  "avatar-tone-3",
  "avatar-tone-4",
] as const;

/*
 * Avatar inisial di atas 5 tone warna. Tone mengikuti student_id % 5.
 * ring = cincin gradien untuk avatar utama (profil / kartu akun sidebar).
 */
export function Avatar({
  student,
  size = "md",
  ring = false,
}: {
  student: AvatarStudent;
  size?: keyof typeof SIZES;
  ring?: boolean;
}) {
  const tone = TONES[((student.student_id % TONES.length) + TONES.length) % TONES.length];

  return (
    <span className={`avatar-frame ${ring ? "avatar-ring" : ""}`}>
      <span aria-hidden="true" className={`avatar ${SIZES[size]} ${tone}`}>
        {initials(student.full_name)}
      </span>
    </span>
  );
}
