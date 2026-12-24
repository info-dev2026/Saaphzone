
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * SAAPHZONE WEBSITE PROXY
 *
 * Maintenance mode:
 * false = Normal website is accessible.
 * true  = Visitors are redirected to /maintenance.
 *
 * Keep this false to make your website live.
 */

const MAINTENANCE_MODE = false;

/**
 * Paths that are always accessible during maintenance mode.
 */
const BYPASS_PREFIXES = [
  "/maintenance",
  "/_next",
  "/api",
  "/favicon",
  "/Saaphzone",
];

/**
 * Proxy function
 */
export function proxy(request: NextRequest) {
  // Allow all requests when maintenance mode is disabled.
  if (!MAINTENANCE_MODE) {
    return NextResponse.next();
  }

  const { pathname } = request.nextUrl;

  // Allow maintenance page and required assets.
  const isBypassed = BYPASS_PREFIXES.some((prefix) =>
    pathname.startsWith(prefix)
  );

  if (isBypassed) {
    return NextResponse.next();
  }

  // Redirect visitors to the maintenance page.
  const maintenanceUrl = request.nextUrl.clone();
  maintenanceUrl.pathname = "/maintenance";

  return NextResponse.redirect(maintenanceUrl);
}

/**
 * Proxy matcher configuration.
 * Excludes Next.js internals and static assets.
 */
export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js|woff2?|ttf|otf)).*)",
  ],
};
