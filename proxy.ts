import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";
import type { Database } from "./lib/supabase/types";

const intl = createMiddleware(routing);

export default async function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  if (pathname !== "/admin" && !pathname.startsWith("/admin/")) return intl(request);

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return NextResponse.next();

  let response = NextResponse.next({ request });
  const supabase = createServerClient<Database>(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(changes) {
        for (const { name, value } of changes) request.cookies.set(name, value);
        const previous = response.cookies.getAll();
        response = NextResponse.next({ request });
        for (const cookie of previous) response.cookies.set(cookie);
        for (const { name, value, options } of changes) {
          response.cookies.set(name, value, options);
        }
      },
    },
  });
  const { data: { user } } = await supabase.auth.getUser();
  // A layout can revoke a session but cannot clear the browser's cookies.
  if (user && pathname === "/admin/login" && searchParams.get("error") === "not-authorized") {
    const { data } = await supabase.rpc("is_admin");
    if (data === false) await supabase.auth.signOut({ scope: "local" });
  }
  response.headers.set("Cache-Control", "private, no-store");
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}

export const config = {
  matcher: ["/admin", "/admin/:path*", "/((?!(?:admin|api|_next|_vercel|opengraph-image)(?:/|$)|.*\\..*).*)"],
};
