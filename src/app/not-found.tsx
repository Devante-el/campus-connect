import Link from "next/link";
import { Icon } from "@/components/icons";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh items-center justify-center px-4">
      <div className="card w-full max-w-md p-7 text-center">
        <p className="font-mono text-[11px] text-ink-muted">404</p>
        <h1 className="mt-1 font-display text-[26px] font-semibold leading-tight text-ink">Halaman tidak ditemukan</h1>
        <p className="mt-2 text-[13.5px] leading-relaxed text-ink-muted">
          Alamat yang kamu buka tidak ada, atau datanya sudah dihapus.
        </p>
        <Link href="/" className="btn btn-primary mt-5">
          <Icon name="arrow-left" size={16} />
          Kembali ke feed
        </Link>
      </div>
    </main>
  );
}
