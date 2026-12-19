import type { ReactNode } from "react";
import { Shell } from "@/components/shell";
import { requireViewer } from "@/lib/session";

/* Semua halaman di grup (app) wajib punya viewer; kalau belum, requireViewer melempar ke /login. */
export default async function AppLayout({ children }: { children: ReactNode }) {
  const viewer = await requireViewer();
  return <Shell viewer={viewer}>{children}</Shell>;
}
