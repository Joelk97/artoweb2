// middleware.ts
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

const LOCALES = ["it", "en"] as const;
type Locale = (typeof LOCALES)[number];
const DEFAULT_LOCALE: Locale = "it";

function pickLocale(req: NextRequest): Locale {
  const cookie = req.cookies.get("NEXT_LOCALE")?.value as Locale | undefined;
  if (cookie && LOCALES.includes(cookie)) return cookie;

  const accept = (req.headers.get("accept-language") || "").toLowerCase();
  const found = LOCALES.find((l) => accept.startsWith(l));
  return (found as Locale) ?? DEFAULT_LOCALE;
}

export function middleware(req: NextRequest) {
  try {
    const { pathname } = req.nextUrl;

    // Escludi asset statici, API e internals di Next
    if (
        pathname.startsWith("/api") ||
        pathname.startsWith("/_next") ||
        pathname.startsWith("/assets") ||
        /\.[^/]+$/.test(pathname) // es: .ico, .png, .svg, .txt, ...
    ) {
      return NextResponse.next();
    }

    // Se il pathname ha già il prefisso lingua, prosegui
    const hasLocale = LOCALES.some(
        (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`)
    );
    if (hasLocale) return NextResponse.next();

    // Redirect alla lingua migliore
    const locale = pickLocale(req);
    const url = req.nextUrl.clone();
    url.pathname = `/${locale}${pathname}`;
    const res = NextResponse.redirect(url);

    // Imposta un cookie di preferenza (opzionale ma utile)
    res.cookies.set("NEXT_LOCALE", locale, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      httpOnly: false,
      sameSite: "lax",
    });

    return res;
  } catch {
    // In caso di problemi in Edge, non bloccare la richiesta
    return NextResponse.next();
  }
}

export const config = {
  matcher: ["/((?!_next/|api/|.*\\..*).*)"],
};
