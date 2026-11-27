import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { locales, defaultLocale } from "./lib/i18n";

// Contenus déplacés ou renommés : ancienne URL (sans locale) → nouvelle URL
const MOVED: Record<string, string> = {
  "/playbooks/test": "/playbooks/windows-local-credentials",
  "/playbooks/20-lab-recap": "/off-log/20-lab-recap",
  "/playbooks/opinion-ai": "/off-log/opinion-ai",
  "/playbooks/who-is-zcook": "/off-log/who-is-zcook",
};

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  const withoutLocale = pathname.replace(/^\/(fr|en)(?=\/|$)/, "");
  if (MOVED[withoutLocale]) {
    return NextResponse.redirect(
      new URL(`/${defaultLocale}${MOVED[withoutLocale]}`, request.url),
      308,
    );
  }

  // Ancienne version anglaise retirée : /en/... redirige vers /fr/...
  if (pathname === "/en" || pathname.startsWith("/en/")) {
    return NextResponse.redirect(
      new URL(`/${defaultLocale}${pathname.slice(3)}`, request.url),
      308,
    );
  }

  // Check if the pathname already has a locale prefix
  const pathnameIsMissingLocale = locales.every(
    (locale) =>
      !pathname.startsWith(`/${locale}/`) && pathname !== `/${locale}`,
  );

  if (pathnameIsMissingLocale) {
    // Redirect to default locale if missing
    return NextResponse.redirect(
      new URL(`/${defaultLocale}${pathname}`, request.url),
    );
  }
}

export const config = {
  matcher: [
    // Skip all internal paths (_next, api, static files, etc.)
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)",
  ],
};
