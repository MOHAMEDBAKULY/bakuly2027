import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { DATA_COOKIE, DATA_HEADER, parseDataMode } from "@/lib/break-ui/mode";

export function middleware(request: NextRequest) {
  if (process.env.NODE_ENV === "production") return NextResponse.next();

  const fromQuery = request.nextUrl.searchParams.get("data");
  const fromCookie = request.cookies.get(DATA_COOKIE)?.value;
  const mode = parseDataMode(fromQuery ?? fromCookie);
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set(DATA_HEADER, mode);

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  if (fromQuery) {
    response.cookies.set(DATA_COOKIE, mode, { path: "/", sameSite: "lax" });
  }
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:webp|png|jpg|jpeg|gif|svg|ico|mp4|woff2)$).*)"],
};
