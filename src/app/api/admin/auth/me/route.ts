import { NextRequest, NextResponse } from "next/server";
import { authenticateAdminRequest } from "@/lib/auth/session";
import { getDb } from "@/lib/db";

export async function GET(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized || !auth.user) {
    return auth.response!;
  }

  const db = getDb();
  const user = db.users.find((u) => u.id === auth.user!.userId);

  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  return NextResponse.json({
    user: {
      id: user.id,
      username: user.username,
      name: user.name,
      role: user.role,
    },
  });
}
