import { NextResponse, type NextRequest } from "next/server";
import {
  defaultLocale,
  getPathnameLocale,
  isEnabledLocale,
  localizeHref,
  localeCookie,
  stripLocale,
} from "@/i18n/config";
import { ROUTES } from "@/constants/routes";

// Pages live under /[locale]/..., so the proxy only redirects URLs without a usable locale.
// It sets no cookie and no header, which keeps the pages cacheable.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const pathnameLocale = getPathnameLocale(pathname);

  if (pathnameLocale && isEnabledLocale(pathnameLocale)) {
    // Tags have their own pages now; keep old /blog?tag= links working.
    const tag = request.nextUrl.searchParams.get("tag")?.trim();
    if (tag && stripLocale(pathname) === ROUTES.BLOG) {
      const tagUrl = request.nextUrl.clone();
      tagUrl.pathname = localizeHref(ROUTES.BLOG_TAG(tag), pathnameLocale);
      tagUrl.search = "";
      return NextResponse.redirect(tagUrl, 308);
    }
    return NextResponse.next();
  }

  const redirectUrl = request.nextUrl.clone();
  if (pathnameLocale) {
    redirectUrl.pathname = localizeHref(pathname, defaultLocale);
  } else {
    const savedLocale = request.cookies.get(localeCookie)?.value;
    const locale = isEnabledLocale(savedLocale) ? savedLocale : defaultLocale;
    redirectUrl.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  }
  return NextResponse.redirect(redirectUrl);
}

// Pages under an enabled locale skip the proxy, because each run (prefetches included) adds Vercel
// transfer. Next needs literals here: when enabledLocales changes, update both entries to match
// (proxy.test.ts fails otherwise).
export const config = {
  matcher: [
    "/((?!en(?:/|$)|api|_next|_vercel|.*\\..*).*)",
    { source: "/en/blog", has: [{ type: "query", key: "tag" }] },
  ],
};
