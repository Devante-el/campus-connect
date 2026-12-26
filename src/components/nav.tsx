"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Student } from "@/lib/types";
import { signOutAction } from "@/lib/actions";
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

/* Tanda merek: kotak gradien berisi ikon topi wisuda putih. */
export function BrandMark({ size = 36 }: { size?: number }) {
  return (
    <span
      aria-hidden="true"
      className="grad-brand grid shrink-0 place-items-center rounded-[12px] shadow"
      style={{ width: size, height: size }}
    >
      <Icon name="school" size={Math.round(size * 0.56)} />
    </span>
  );
}

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="flex min-h-11 min-w-0 items-center gap-2 rounded-2xl">
      <BrandMark size={compact ? 32 : 36} />
      <span className="whitespace-nowrap font-display text-[16.5px] font-semibold leading-none tracking-[-0.01em] text-ink">
        Campus Connect
      </span>
    </Link>
  );
}

/* Sidebar desktop (>= lg). Menempel langsung di kanvas: tanpa kartu/background sendiri. */
export function SideNav({ viewer }: { viewer: Student }) {
  const pathname = usePathname();
  const items = navItems(viewer);

  return (
    <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col justify-between p-6 lg:flex">
      <div className="flex flex-col gap-4">
        <div className="px-1">
          <Brand />
        </div>

        <nav aria-label="Navigasi utama" className="flex flex-col gap-1">
          {items.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`nav-item ${active ? "nav-item-active" : ""}`}
              >
                <Icon name={item.icon} size={20} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="flex flex-col gap-3 rounded-[16px] border border-line bg-surface p-4 shadow-[var(--panel-shadow)]">
        <div className="flex items-center gap-3">
          <Avatar student={viewer} ring />
          <div className="flex min-w-0 flex-col">
            <span className="text-[11px] font-semibold text-ink-muted">Masuk sebagai</span>
            <span className="truncate text-[13px] font-semibold text-ink">{viewer.full_name}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <form action={signOutAction} className="flex-1">
            <button type="submit" className="btn btn-secondary w-full text-primary-text">
              <Icon name="swap" size={15} />
              Keluar
            </button>
          </form>
          <ThemeToggle />
        </div>
      </div>
    </aside>
  );
}

/* Bottom nav mobile: bar penuh 4 kolom, pill aktif lavender. */
export function BottomNav({ viewer }: { viewer: Student }) {
  const pathname = usePathname();
  const items = navItems(viewer);

  return (
    <nav
      aria-label="Navigasi utama"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface px-2 pb-[env(safe-area-inset-bottom)] pt-1 lg:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-4 gap-1">
        {items.map((item) => {
          const active = isActive(pathname, item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`dock-item min-h-[52px] ${active ? "dock-item-active" : ""}`}
            >
              <Icon name={item.icon} size={20} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

/* Top bar HP: brand + nama depan + tombol keluar + toggle tema; tanpa menu disclosure. */
export function MobileTopBar({ viewer }: { viewer: Student }) {
  const firstName = viewer.full_name.trim().split(/\s+/)[0] ?? viewer.full_name;

  return (
    <header className="sticky top-0 z-30 flex h-[60px] items-center justify-between gap-3 border-b border-line bg-surface px-4 lg:hidden">
      <Brand compact />
      <div className="flex shrink-0 items-center gap-1.5">
        <span className="hidden font-body text-[12.5px] font-medium text-ink-muted sm:inline">
          {firstName}
        </span>
        <form action={signOutAction}>
          <button type="submit" className="btn btn-secondary btn-sm px-3 text-primary-text">
            Keluar
          </button>
        </form>
        <ThemeToggle />
      </div>
    </header>
  );
}
