import type { ReactNode, SVGProps } from "react";

/* Ikon garis 24x24 digambar sendiri (stroke 1.6, ujung bulat) supaya tidak bergantung library ikon. */
const ICONS = {
  home: <path d="M4 10.8 12 4.4l8 6.4V20h-5.4v-5.4H9.4V20H4z" />,
  users: (
    <>
      <circle cx="9" cy="8.6" r="3.1" />
      <path d="M3.4 19.6a5.6 5.6 0 0 1 11.2 0" />
      <path d="M15.8 5.9a2.9 2.9 0 0 1 0 5.4" />
      <path d="M17.6 14.4a4.4 4.4 0 0 1 3 4.4" />
    </>
  ),
  group: (
    <>
      <rect x="4" y="4" width="6.6" height="6.6" rx="1.8" />
      <rect x="13.4" y="4" width="6.6" height="6.6" rx="1.8" />
      <rect x="4" y="13.4" width="6.6" height="6.6" rx="1.8" />
      <rect x="13.4" y="13.4" width="6.6" height="6.6" rx="1.8" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8.2" r="3.6" />
      <path d="M5.2 20a6.8 6.8 0 0 1 13.6 0" />
    </>
  ),
  heart: <path d="M12 19.6s-7.4-4.5-7.4-9.6A4.1 4.1 0 0 1 12 7.4a4.1 4.1 0 0 1 7.4 2.6c0 5.1-7.4 9.6-7.4 9.6Z" />,
  "heart-filled": (
    <path
      fill="currentColor"
      stroke="none"
      d="M12 19.6s-7.4-4.5-7.4-9.6A4.1 4.1 0 0 1 12 7.4a4.1 4.1 0 0 1 7.4 2.6c0 5.1-7.4 9.6-7.4 9.6Z"
    />
  ),
  comment: <path d="M20 11.5a7 7 0 0 1-10.4 6.1L5 19l1.4-4.1A7 7 0 1 1 20 11.5Z" />,
  trash: (
    <>
      <path d="M5 7h14" />
      <path d="M10 7V5h4v2" />
      <path d="M7.2 7l.7 12h8.2l.7-12" />
      <path d="M10.2 11v4.5M13.8 11v4.5" />
    </>
  ),
  swap: (
    <>
      <path d="M7 7h11" />
      <path d="m14.5 3.5 3.5 3.5-3.5 3.5" />
      <path d="M17 17H6" />
      <path d="m9.5 13.5-3.5 3.5 3.5 3.5" />
    </>
  ),
  "chevron-right": <path d="m9 6 6 6-6 6" />,
  "arrow-left": (
    <>
      <path d="M19 12H5" />
      <path d="m11 6-6 6 6 6" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="6.3" />
      <path d="m15.8 15.8 4.4 4.4" />
    </>
  ),
  moon: <path d="M20 14.6A8.4 8.4 0 0 1 9.4 4 7 7 0 1 0 20 14.6Z" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M18.4 5.6l-1.6 1.6M7.2 16.8l-1.6 1.6" />
    </>
  ),
  calendar: (
    <>
      <rect x="4" y="5.5" width="16" height="14.5" rx="2.5" />
      <path d="M8 3.5v3M16 3.5v3M4 10.5h16" />
    </>
  ),
  lock: (
    <>
      <rect x="5.5" y="11" width="13" height="9" rx="2.4" />
      <path d="M8.5 11V8.2a3.5 3.5 0 0 1 7 0V11" />
    </>
  ),
  code: (
    <>
      <path d="m9 7.5-4.5 4.5L9 16.5" />
      <path d="m15 7.5 4.5 4.5L15 16.5" />
    </>
  ),
  book: (
    <>
      <path d="M12 6.5C10 4.8 7.2 4.4 4.5 5v13c2.7-.6 5.5-.2 7.5 1.5 2-1.7 4.8-2.1 7.5-1.5V5c-2.7-.6-5.5-.2-7.5 1.5Z" />
      <path d="M12 6.5v13" />
    </>
  ),
  ball: (
    <>
      <circle cx="12" cy="12" r="8.2" />
      <path d="m12 8.6 3.2 2.3-1.2 3.7h-4L8.8 10.9z" />
      <path d="M12 3.8v4.8M4.2 9.7l4.6 1.2M19.8 9.7l-4.6 1.2M7.6 19.6l2.4-4M16.4 19.6l-2.4-4" />
    </>
  ),
  briefcase: (
    <>
      <rect x="3.6" y="7.8" width="16.8" height="11.4" rx="2.4" />
      <path d="M9 7.8V6.4A1.6 1.6 0 0 1 10.6 4.8h2.8A1.6 1.6 0 0 1 15 6.4v1.4" />
      <path d="M3.6 12.8h16.8" />
    </>
  ),
  check: <path d="m5.5 12.5 4.2 4.2 8.8-9.4" />,
  x: <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />,
  school: (
    <>
      <path d="M3 9.4 12 5l9 4.4-9 4.4z" />
      <path d="M6.6 11.6v4.6c0 1.5 2.4 2.6 5.4 2.6s5.4-1.1 5.4-2.6v-4.6" />
      <path d="M21 9.4v5.2" />
    </>
  ),
  "arrow-right": (
    <>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
  send: (
    <>
      <path d="M20 4.5 4 11.2l6.3 2.5L12.8 20z" />
      <path d="m10.3 13.7 9.7-9.2" />
    </>
  ),
  inbox: (
    <>
      <path d="M4 13.4 6.2 5.8a1.6 1.6 0 0 1 1.5-1.2h8.6a1.6 1.6 0 0 1 1.5 1.2L20 13.4v4.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.9z" />
      <path d="M4 13.4h4.2l1.2 2.2h5.2l1.2-2.2H20" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof ICONS;

type IconProps = { name: IconName; size?: number } & Omit<SVGProps<SVGSVGElement>, "name">;

export function Icon({ name, size = 20, ...rest }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {ICONS[name]}
    </svg>
  );
}
