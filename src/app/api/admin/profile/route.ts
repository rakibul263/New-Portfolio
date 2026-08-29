import { NextRequest, NextResponse } from "next/server";
import { authenticateAdminRequest } from "@/lib/auth/session";
import { getDb, updateDb } from "@/lib/db";
import { ProfileData } from "@/types/cms";

export async function GET(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  const db = getDb();
  return NextResponse.json({ profile: db.profile });
}

export async function PUT(req: NextRequest) {
  const auth = await authenticateAdminRequest(req);
  if (!auth.authorized) return auth.response!;

  try {
    const body: ProfileData = await req.json();
    const updated = updateDb("profile", (current) => ({
      ...current,
      ...body,
    }));

    return NextResponse.json({ success: true, profile: updated });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to update profile" }, { status: 500 });
  }
}
