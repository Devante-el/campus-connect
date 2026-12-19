import type { IconName } from "./icons";

/* Empat komunitas seed dapat ikon & warna masing-masing; komunitas baru memakai default. */
const ICONS: IconName[] = ["code", "book", "ball", "briefcase"];

export function communityIcon(communityId: number): IconName {
  return ICONS[(communityId - 1) % ICONS.length] ?? "group";
}

export function communityTone(communityId: number): 0 | 1 | 2 | 3 {
  return (((communityId - 1) % 4) as 0 | 1 | 2 | 3);
}
