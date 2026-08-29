import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

const ADMIN_AUTH_COOKIE = "portfolio_admin_session";

function getSecretKey(): Uint8Array {
  const secret =
    process.env.JWT_SECRET ||
    process.env.ADMIN_JWT_SECRET ||
    "portfolio-super-secret-jwt-key-2026-rakibul-shuvo-e9b4d8a1c7";
  return new TextEncoder().encode(secret);
}

async function verifyToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, getSecretKey());
    return payload;
  } catch {
    return null;
  }
}

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // 1. Extract Token from Authorization Bearer Header or Cookie
  let token: string | undefined;
  const authHeader = req.headers.get("authorization");
  if (authHeader && authHeader.toLowerCase().startsWith("bearer ")) {
    token = authHeader.substring(7).trim();
  } else {
    token = req.cookies.get(ADMIN_AUTH_COOKIE)?.value;
  }

  const payload = token ? await verifyToken(token) : null;
  const isAuthenticated = Boolean(payload);

  // 2. Allow Public Login Endpoint
  if (pathname === "/admin/login" || pathname === "/api/admin/auth/login") {
    if (isAuthenticated && pathname === "/admin/login") {
      return NextResponse.redirect(new URL("/admin/dashboard", req.url));
    }
    return NextResponse.next();
  }

  // 3. Protect Admin API Routes (/api/admin/*)
  if (pathname.startsWith("/api/admin")) {
    if (!isAuthenticated) {
      return NextResponse.json(
        { error: "Unauthorized. A valid JWT bearer token or admin session is required." },
        { status: 401 }
      );
    }
    return NextResponse.next();
  }

  // 4. Protect Admin Frontend Pages (/admin/*)
  if (pathname.startsWith("/admin")) {
    if (!isAuthenticated) {
      const loginUrl = new URL("/admin/login", req.url);
      if (pathname !== "/admin") {
        loginUrl.searchParams.set("callbackUrl", pathname);
      }
      return NextResponse.redirect(loginUrl);
    }
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/api/admin/:path*",
  ],
};
