import type { ReactNode } from "react";
import type { Student } from "@/lib/types";
import { BottomNav, MobileTopBar, SideNav } from "./nav";

/* Kerangka aplikasi: sidebar (desktop) atau top bar + bottom tab (HP), plus main. */
export function Shell({ viewer, children }: { viewer: Student; children: ReactNode }) {
  return (
    <div className="mx-auto flex w-full max-w-[1200px] flex-col lg:flex-row lg:gap-5 lg:px-5 lg:py-5">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink"
      >
        Lewati ke konten
      </a>
      <SideNav viewer={viewer} />
      <div className="flex min-w-0 flex-1 flex-col">
        <MobileTopBar viewer={viewer} />
        <main id="main" className="min-w-0 flex-1 px-4 pb-28 pt-5 sm:px-6 lg:px-0 lg:pb-6 lg:pt-0">
          {children}
        </main>
      </div>
      <BottomNav viewer={viewer} />
    </div>
  );
}
