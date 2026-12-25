import type { ReactNode } from "react";
import type { Student } from "@/lib/types";
import { BottomNav, MobileTopBar, SideNav } from "./nav";

/* Kerangka aplikasi: sidebar (desktop) atau top bar + bottom bar (HP), plus main. */
export function Shell({ viewer, children }: { viewer: Student; children: ReactNode }) {
  return (
    <div className="flex min-h-dvh">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-surface focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink"
      >
        Lewati ke konten
      </a>
      <SideNav viewer={viewer} />
      <div className="flex min-w-0 flex-1 flex-col">
        <MobileTopBar viewer={viewer} />
        <main id="main" className="flex-1 px-4 pb-28 pt-4 lg:px-8 lg:py-6">
          <div className="flex w-full justify-center">{children}</div>
        </main>
        <BottomNav viewer={viewer} />
      </div>
    </div>
  );
}
