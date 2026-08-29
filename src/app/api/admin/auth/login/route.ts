import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { comparePassword } from "@/lib/auth/password";
import { signAdminToken } from "@/lib/auth/jwt";
import { ADMIN_AUTH_COOKIE } from "@/lib/auth/session";
import { checkRateLimit, getClientIp } from "@/lib/security/rateLimit";

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req.headers);
    const rateCheck = checkRateLimit(`login:${ip}`, 6, 15 * 60 * 1000); // Max 6 attempts per 15 mins

    if (!rateCheck.success) {
      return NextResponse.json(
        { error: "Too many login attempts. Please wait 15 minutes before trying again." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const { password } = body;

    if (!password) {
      return NextResponse.json(
        { error: "Password is required." },
        { status: 400 }
      );
    }

    const envPassword = process.env.ADMIN_PASSWORD;
    const db = getDb();
    const defaultUser = db.users?.[0] || {
      id: "admin-1",
      username: "admin",
      name: "Rakibul Hasan",
      role: "admin" as const,
    };

    let isAuthorized = false;

    // 1. Check against process.env.ADMIN_PASSWORD
    if (envPassword) {
      if (password === envPassword) {
        isAuthorized = true;
      }
    }

    // 2. Fallback: Check against DB users passwords if env is not set or hasn't matched
    if (!isAuthorized && db.users && db.users.length > 0) {
      for (const u of db.users) {
        if (await comparePassword(password, u.passwordHash)) {
          isAuthorized = true;
          break;
        }
      }
    }

    // 3. Fallback default if not configured in .env
    if (!isAuthorized && !envPassword && (password === "admin123456" || password === "admin")) {
      isAuthorized = true;
    }

    if (!isAuthorized) {
      return NextResponse.json(
        { error: "Invalid security password." },
        { status: 401 }
      );
    }

    const token = await signAdminToken({
      userId: defaultUser.id || "admin-1",
      username: defaultUser.username || "admin",
      role: defaultUser.role || "admin",
    });

    const response = NextResponse.json({
      success: true,
      token,
      user: {
        id: defaultUser.id || "admin-1",
        username: defaultUser.username || "admin",
        name: defaultUser.name || "Administrator",
        role: defaultUser.role || "admin",
      },
    });

    // Set HTTP-only secure cookie
    response.cookies.set({
      name: ADMIN_AUTH_COOKIE,
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return response;
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Authentication failed." },
      { status: 500 }
    );
  }
}
