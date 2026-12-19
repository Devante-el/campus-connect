import { avatarTone, initials } from "@/lib/format";

type AvatarStudent = { student_id: number; full_name: string };

const SIZES = {
  sm: "size-8 text-[11px]",
  md: "size-10 text-[13px]",
  lg: "size-16 text-xl",
} as const;

/* Avatar inisial: inisial + warna tone yang ditentukan student_id (bukan nama, supaya stabil). */
export function Avatar({ student, size = "md" }: { student: AvatarStudent; size?: keyof typeof SIZES }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 select-none items-center justify-center rounded-full font-display font-bold tracking-tight ${SIZES[size]} av-${avatarTone(student.student_id)}`}
    >
      {initials(student.full_name)}
    </span>
  );
}
