/* Inisial avatar: satu huruf dari dua kata pertama ("Devante El Asad" -> "DE"). */
export function initials(fullName: string): string {
  const words = fullName.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "?";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

/* Warna avatar bergilir 4 tone berdasarkan student_id (stabil, tidak random). */
export function avatarTone(studentId: number): 0 | 1 | 2 | 3 {
  return (((studentId - 1) % 4) as 0 | 1 | 2 | 3);
}

const dateFormatter = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", year: "numeric" });
const monthFormatter = new Intl.DateTimeFormat("id-ID", { month: "long", year: "numeric" });

/* Waktu relatif: "baru saja", "5 menit lalu", "2 jam lalu", "kemarin", "3 hari lalu", lalu tanggal. */
export function timeAgo(date: Date, now: Date = new Date()): string {
  const seconds = Math.max(0, Math.floor((now.getTime() - date.getTime()) / 1000));
  if (seconds < 60) return "baru saja";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} menit lalu`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} jam lalu`;
  const days = Math.floor(hours / 24);
  if (days === 1) return "kemarin";
  if (days < 7) return `${days} hari lalu`;
  return dateFormatter.format(date);
}

export function monthYear(date: Date): string {
  return monthFormatter.format(date);
}
