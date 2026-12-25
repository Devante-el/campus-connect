import type { IconName } from "./icons";

/* Empat komunitas seed dapat ikon masing-masing; komunitas baru memakai default. */
const ICONS: IconName[] = ["code", "book", "ball", "briefcase"];

/* Warna tone komunitas sejajar dengan ikonnya (4 tone dari token avatar). */
const TONES = [
  "bg-[var(--av-0-bg)] text-[var(--av-0-fg)]",
  "bg-[var(--av-1-bg)] text-[var(--av-1-fg)]",
  "bg-[var(--av-2-bg)] text-[var(--av-2-fg)]",
  "bg-[var(--av-3-bg)] text-[var(--av-3-fg)]",
] as const;

function slot(communityId: number, length: number): number {
  return (((communityId - 1) % length) + length) % length;
}

export function communityIcon(communityId: number): IconName {
  return ICONS[slot(communityId, ICONS.length)] ?? "group";
}

export function communityToneClass(communityId: number): string {
  return TONES[slot(communityId, TONES.length)];
}
