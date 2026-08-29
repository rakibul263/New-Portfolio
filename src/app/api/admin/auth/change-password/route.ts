import { NextRequest, NextResponse } from "next/server";
import { authenticateAdminRequest } from "@/lib/auth/session";
import { getDb, updateDb } from "@/lib/db";
import { comparePassword, hashPassword } from "@/lib/auth/password";

export async function POST(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized || !auth.user) {
    return auth.response!;
  }

  try {
    const body = await req.json();
    const { currentPassword, newPassword } = body;

    if (!currentPassword || !newPassword) {
      return NextResponse.json(
        { error: "Current password and new password are required." },
        { status: 400 }
      );
    }

    if (String(newPassword).length < 6) {
      return NextResponse.json(
        { error: "New password must be at least 6 characters long." },
        { status: 400 }
      );
    }

    const db = getDb();
    const userIndex = db.users.findIndex((u) => u.id === auth.user!.userId);

    if (userIndex === -1) {
      return NextResponse.json({ error: "User not found." }, { status: 404 });
    }

    const user = db.users[userIndex];
    const isMatch = await comparePassword(currentPassword, user.passwordHash);

    if (!isMatch) {
      return NextResponse.json(
        { error: "Current password does not match." },
        { status: 400 }
      );
    }

    const newHash = await hashPassword(newPassword);

    updateDb("users", (current) => {
      const updated = [...current];
      updated[userIndex] = {
        ...updated[userIndex],
        passwordHash: newHash,
        updatedAt: new Date().toISOString(),
      };
      return updated;
    });

    return NextResponse.json({
      success: true,
      message: "Password changed successfully.",
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to change password." },
      { status: 500 }
    );
  }
}
