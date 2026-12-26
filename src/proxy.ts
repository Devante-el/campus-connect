import { auth } from "@/lib/auth/server";

/* Semua halaman butuh sesi Neon Auth kecuali /login; /api/auth ditangani handler-nya sendiri. */
export default auth.middleware({
  loginUrl: "/login",
  publicRoutes: ["/login"],
});

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
