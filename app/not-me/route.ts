import { NextResponse } from "next/server";
import {
  OWNER_COOKIE,
  cookieSecureFromRequest,
  ownerCookieOptions,
  signOwnerCookie,
  visitorCookieSecret,
} from "@/lib/visitor-cookie";

export const dynamic = "force-dynamic";

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="robots" content="noindex, nofollow" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Not counted</title>
    <style>
      html, body { margin: 0; background: #0a0a0b; color: #fafafa; font: 14px/1.4 ui-sans-serif, system-ui, sans-serif; }
      main { min-height: 100dvh; display: grid; place-items: center; padding: 24px; }
      p { margin: 0; }
    </style>
  </head>
  <body>
    <main>
      <p>This browser is excluded from the visitor count.</p>
    </main>
    <script>try { sessionStorage.removeItem("bk_visit"); } catch (e) {}</script>
  </body>
</html>`;

export async function GET(request: Request) {
  const secret = visitorCookieSecret();
  const response = new NextResponse(html, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
      "X-Content-Type-Options": "nosniff",
    },
  });
  response.cookies.set(OWNER_COOKIE, signOwnerCookie(secret), ownerCookieOptions(cookieSecureFromRequest(request)));
  return response;
}
