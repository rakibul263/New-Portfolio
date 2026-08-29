import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { verifyAdminToken, AdminTokenPayload } from "./jwt";

export const ADMIN_AUTH_COOKIE = "portfolio_admin_session";

/**
 * Extract and verify JWT token from Request headers or cookies
 */
export async function getAdminSession(req?: NextRequest): Promise<AdminTokenPayload | null> {
  let token: string | undefined;

  if (req) {
    // 1. Check Bearer Token in Authorization header
    const authHeader = req.headers.get("authorization");
    if (authHeader && authHeader.toLowerCase().startsWith("bearer ")) {
      token = authHeader.substring(7).trim();
    }

    // 2. Check HTTP-only Session Cookie if no header token
    if (!token) {
      token = req.cookies.get(ADMIN_AUTH_COOKIE)?.value;
    }
  } else {
    try {
      const cookieStore = await cookies();
      token = cookieStore.get(ADMIN_AUTH_COOKIE)?.value;
    } catch {
      return null;
    }
  }

  if (!token) {
    return null;
  }

  return verifyAdminToken(token);
}

/**
 * Authenticate incoming API request using signed JWT
 */
export async function authenticateAdminRequest(req: NextRequest): Promise<{
  authorized: boolean;
  user?: AdminTokenPayload;
  response?: NextResponse;
}> {
  const session = await getAdminSession(req);

  if (!session) {
    return {
      authorized: false,
      response: NextResponse.json(
        { error: "Unauthorized. Valid JWT token or admin session required." },
        { status: 401 }
      ),
    };
  }

  return {
    authorized: true,
    user: session,
  };
}
