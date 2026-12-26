import { createNeonAuth } from "@neon/auth/next/server";

/* Satu instance server dipakai RSC, server action, route handler, dan middleware (proxy). */
export const auth = createNeonAuth({
  baseUrl: process.env.NEON_AUTH_BASE_URL!,
  cookies: {
    secret: process.env.NEON_AUTH_COOKIE_SECRET!,
  },
});
