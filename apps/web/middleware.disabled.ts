import { NextResponse, type NextRequest } from "next/server";

const MEMBER_COOKIE = "xmfl_mock";
const MEMBER_VALUE = "member";

function isProtectedPath(pathname: string) {
  if (pathname.startsWith("/feed")) return true;
  if (pathname.startsWith("/alert")) return true;
  if (pathname.startsWith("/admin")) return true;
  return false;
}

export function middleware(request: NextRequest) {
  if (!isProtectedPath(request.nextUrl.pathname)) {
    return NextResponse.next();
  }

  const session = request.cookies.get(MEMBER_COOKIE)?.value;
  if (session === MEMBER_VALUE) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = "/login";
  url.searchParams.set("next", `${request.nextUrl.pathname}${request.nextUrl.search}`);
  return NextResponse.redirect(url);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
