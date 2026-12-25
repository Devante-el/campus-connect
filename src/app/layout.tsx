import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Plus_Jakarta_Sans, Red_Hat_Mono } from "next/font/google";
import "./globals.css";

/*
 * Tipografi mengikuti referensi Stitch (25 Des 2026): Instrument Sans untuk headline/brand/nama/angka,
 * Plus Jakarta Sans untuk body/label, Red Hat Mono untuk handle, timestamp, dan counter.
 * Font di-expose sebagai variabel CSS (--font-*-var) lalu dipetakan ke @theme di globals.css.
 */
const display = Instrument_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display-var",
  display: "swap",
});
const body = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body-var",
  display: "swap",
});
const mono = Red_Hat_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono-var",
  display: "swap",
});

/*
 * Script tema: dijalankan sebelum paint supaya tidak ada kedip terang->gelap. Tema ditulis sebagai
 * atribut data-theme di <html> (dibaca token :root[data-theme="dark"] di globals.css).
 * Urutan: pilihan tersimpan di localStorage; kalau tidak ada, ikut preferensi sistem.
 */
const THEME_SCRIPT = `(function(){try{var s=localStorage.getItem("cc-theme");var r=document.documentElement;var d=s==="dark"||(s!=="light"&&window.matchMedia("(prefers-color-scheme: dark)").matches);r.setAttribute("data-theme",d?"dark":"light");r.style.colorScheme=d?"dark":"light";}catch(e){}})();`;

export const metadata: Metadata = {
  title: { default: "Campus Connect", template: "%s | Campus Connect" },
  description: "Social network kampus untuk belajar PostgreSQL.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbf8ff" },
    { media: "(prefers-color-scheme: dark)", color: "#12131a" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" suppressHydrationWarning className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
