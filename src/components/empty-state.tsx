import type { ReactNode } from "react";
import { Icon, type IconName } from "./icons";

export function EmptyState({
  icon = "group",
  title,
  body,
  children,
}: {
  icon?: IconName;
  title: string;
  body?: string;
  children?: ReactNode;
}) {
  return (
    <div className="card flex flex-col items-center p-7 text-center">
      <span className="icon-tile rounded-full bg-[var(--primary-soft)] text-[var(--primary-text)]" aria-hidden="true">
        <Icon name={icon} size={20} />
      </span>
      <p className="mt-3 font-display text-[20px] font-semibold leading-tight text-ink">{title}</p>
      {body ? <p className="mt-1 max-w-[44ch] text-[13.5px] leading-relaxed text-ink-muted">{body}</p> : null}
      {children ? <div className="mt-4">{children}</div> : null}
    </div>
  );
}
