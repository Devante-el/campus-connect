"use client";

import { Icon } from "./icons";

/*
 * Tombol tema terang/gelap.
 * - Kelas .dark di <html> diatur oleh script kecil di layout (sebelum paint, tanpa kedip).
 * - Tanpa pilihan tersimpan -> ikut prefers-color-scheme sistem.
 * - Klik -> simpan pilihan di localStorage dan timpa preferensi sistem.
 * Ikon matahari tampil saat tema gelap (artinya: klik untuk ke terang), bulan saat terang.
 */
export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = !root.classList.contains("dark");
    root.classList.toggle("dark", next);
    root.style.colorScheme = next ? "dark" : "light";
    try {
      localStorage.setItem("cc-theme", next ? "dark" : "light");
    } catch {
      /* localStorage bisa diblokir (mode privat): toggle tetap jalan untuk sesi ini */
    }
  }

  return (
    <button type="button" onClick={toggle} aria-label="Ganti tema terang atau gelap" title="Ganti tema" className="icon-btn border border-line">
      <Icon name="sun" size={18} className="hidden dark:block" />
      <Icon name="moon" size={18} className="dark:hidden" />
    </button>
  );
}
