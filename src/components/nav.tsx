"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Student } from "@/lib/types";
import { Avatar } from "./avatar";
import { Icon, type IconName } from "./icons";
import { ThemeToggle } from "./theme-toggle";

type NavItem = { href: string; label: string; icon: IconName };

function navItems(viewer: Student): NavItem[] {
  return [
    { href: "/", label: "Feed", icon: "home" },
    { href: "/friends", label: "Teman", icon: "users" },
    { href: "/communities", label: "Komunitas", icon: "group" },
    { href: `/profile/${viewer.username}`, label: "Profil", icon: "user" },
  ];
}

/* Item aktif: "/" hanya cocok persis; "/profile/x" cocok untuk semua halaman profil. */
function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  if (href.startsWith("/profile/")) return pathname.startsWith("/profile/");
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5 rounded-lg">
      <span
        aria-hidden="true"
        className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary font-display text-[13px] font-bold text-on-primary"
      >
        CC
      </span>
      <span className={`font-display text-[17px] font-bold tracking-tight text-ink ${compact ? "hidden sm:inline" : ""}`}>
        Campus Connect
      </span>
    </Link>
  );
}

/* Sidebar desktop (>= lg). Di layar kecil diganti BottomNav + MobileTopBar. */
export function SideNav({ viewer }: { viewer: Student }) {
  const pathname = usePathname();
  const items = navItems(viewer);

  return (
    <aside className="hidden w-[236px] shrink-0 lg:sticky lg:top-5 lg:flex lg:h-[calc(100dvh-2.5rem)] lg:self-start">
      <div className="card flex h-full w-full flex-col p-4">
        <div className="px-1 pt-1">
          <Brand />
        </div>

        <nav aria-label="Navigasi utama" className="mt-5 flex flex-col gap-1">
          {items.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm transition-colors ${
                  active
                    ? "bg-primary-soft font-semibold text-primary-text"
                    : "font-medium text-ink-muted hover:bg-surface-2 hover:text-ink"
                }`}
              >
                <Icon name={item.icon} size={19} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto space-y-3 pt-5">
          <div className="flex items-center justify-between px-2">
            <span className="text-xs font-medium text-ink-muted">Tema</span>
            <ThemeToggle />
          </div>

          <div className="rounded-xl border border-line bg-canvas p-3">
            <p className="text-xs text-ink-muted">Masuk sebagai</p>
            <div className="mt-1.5 flex items-center gap-2.5">
              <Avatar student={viewer} size="sm" />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold leading-tight text-ink">{viewer.full_name}</p>
                <p className="truncate font-mono text-[11px] text-ink-muted">@{viewer.username}</p>
              </div>
            </div>
            <Link href="/login" className="btn btn-secondary btn-sm mt-3 w-full">
              <Icon name="swap" size={15} />
              Ganti akun
            </Link>
          </div>
        </div>
      </div>
    </aside>
  );
}

/* Bar bawah khusus HP: 4 tujuan utama selalu satu tap, item aktif ditandai pill + semibold. */
export function BottomNav({ viewer }: { viewer: Student }) {
  const pathname = usePathname();
  const items = navItems(viewer);

  return (
    <nav
      aria-label="Navigasi utama"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <div className="grid grid-cols-4 gap-1 px-2 py-1.5">
        {items.map((item) => {
          const active = isActive(pathname, item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`flex min-h-[52px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 text-xs transition-colors ${
                active ? "bg-primary-soft font-semibold text-primary-text" : "font-medium text-ink-muted hover:bg-surface-2"
              }`}
            >
              <Icon name={item.icon} size={20} />
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export function MobileTopBar({ viewer }: { viewer: Student }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuId = "mobile-account-menu";

  /* Tutup menu saat Escape atau klik di luar area tombol + menu. */
  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    function onPointerDown(event: PointerEvent) {
      if (!menuRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-line bg-canvas/95 px-4 py-2.5 backdrop-blur sm:px-6 lg:hidden">
      <Brand compact />
      <div className="flex items-center gap-1">
        <ThemeToggle />
        <div className="relative" ref={menuRef}>
          <button
            type="button"
            aria-label="Menu akun"
            aria-haspopup="menu"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((v) => !v)}
            className={`icon-btn border border-line ${open ? "bg-surface-2 text-ink" : ""}`}
          >
            <Icon name="user" size={20} />
          </button>
          {open ? (
            <div
              id={menuId}
              role="menu"
              aria-label="Menu akun"
              className="card absolute right-0 top-full z-50 mt-4 w-52 p-1 shadow-xl"
            >
              <Link
                role="menuitem"
                href={`/profile/${viewer.username}`}
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center gap-2.5 rounded-xl px-3 text-sm font-medium text-ink transition-colors hover:bg-surface-2 focus-visible:bg-surface-2"
              >
                <Icon name="user" size={17} />
                Kelola profil
              </Link>
              <Link
                role="menuitem"
                href="/login"
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center gap-2.5 rounded-xl px-3 text-sm font-medium text-ink transition-colors hover:bg-surface-2 focus-visible:bg-surface-2"
              >
                <Icon name="swap" size={17} />
                Ganti akun
              </Link>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
